package com.hp.demo.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hp.demo.dto.CreateTestRecordRequest;
import com.hp.demo.dto.TestRecordResponse;
import com.hp.demo.dto.UpdateTestRecordRequest;
import com.hp.demo.entity.Batch;
import com.hp.demo.entity.HeatPipe;
import com.hp.demo.entity.TestRecord;
import com.hp.demo.repository.BatchRepository;
import com.hp.demo.repository.HeatPipeRepository;
import com.hp.demo.repository.TestRecordRepository;

import jakarta.persistence.EntityManager;

@Service
public class TestRecordService {

	private final BatchRepository batchRepository;
	private final HeatPipeRepository heatPipeRepository;
	private final TestRecordRepository testRecordRepository;
	private final EntityManager entityManager;

	public TestRecordService(BatchRepository batchRepository, HeatPipeRepository heatPipeRepository,
			TestRecordRepository testRecordRepository, EntityManager entityManager) {

		this.batchRepository = batchRepository;
		this.heatPipeRepository = heatPipeRepository;
		this.testRecordRepository = testRecordRepository;
		this.entityManager = entityManager;
	}

	@Transactional
	public TestRecordResponse addTestRecord(Long batchId, CreateTestRecordRequest request) {

		// Lock the batch to prevent duplicate test numbers
		Batch batch = batchRepository.findByIdForUpdate(batchId)
				.orElseThrow(() -> new RuntimeException("Batch not found with ID: " + batchId));

		// Verify that the pipe belongs to this batch
		HeatPipe pipe = heatPipeRepository.findByBatch_BatchIdAndPipeId(batchId, request.getPipeId())
				.orElseThrow(() -> new RuntimeException("Pipe not found in batch with ID: " + batchId));

		TestRecord record = new TestRecord();

		record.setBatch(batch);
		record.setHeatPipe(pipe);

		// Automatically assign the next test number
		record.setTestNumber(batch.getNextTestNumber());

		record.setAngle(request.getAngle());
		record.setPowerW(request.getPowerW());
		record.setVoltageV(request.getVoltageV());
		record.setCurrentA(request.getCurrentA());

		record.setHotSideT1(request.getHotSideT1());
		record.setColdSideT2(request.getColdSideT2());
		record.setAmbientT3(request.getAmbientT3());

		// MySQL calculates delta_t automatically
		record.setDurationMinutes(request.getDurationMinutes());
		record.setTestedAt(request.getTestedAt());

		TestRecord savedRecord = testRecordRepository.saveAndFlush(record);

		// Increment the batch counter
		batch.setNextTestNumber(batch.getNextTestNumber() + 1);

		entityManager.flush();

		// Retrieve the database-generated delta_t
		entityManager.refresh(savedRecord);

		return mapToResponse(savedRecord);
	}

	@Transactional
	public TestRecordResponse updateTestRecord(Long batchId, Long testId, UpdateTestRecordRequest request) {

		// Find the test record within the specified batch
		TestRecord record = testRecordRepository.findByTestIdAndBatch_BatchId(testId, batchId)
				.orElseThrow(() -> new RuntimeException("Test record not found with ID: " + testId));

		// Verify that the new pipe belongs to the same batch
		HeatPipe pipe = heatPipeRepository.findByBatch_BatchIdAndPipeId(batchId, request.getPipeId())
				.orElseThrow(() -> new RuntimeException("Pipe not found in batch with ID: " + batchId));

		record.setHeatPipe(pipe);
		record.setAngle(request.getAngle());
		record.setPowerW(request.getPowerW());
		record.setVoltageV(request.getVoltageV());
		record.setCurrentA(request.getCurrentA());

		record.setHotSideT1(request.getHotSideT1());
		record.setColdSideT2(request.getColdSideT2());
		record.setAmbientT3(request.getAmbientT3());

		record.setDurationMinutes(request.getDurationMinutes());
		record.setTestedAt(request.getTestedAt());

		// Do not change testNumber or deltaT manually
		TestRecord updatedRecord = testRecordRepository.saveAndFlush(record);

		// Retrieve MySQL-generated delta_t
		entityManager.refresh(updatedRecord);

		return mapToResponse(updatedRecord);
	}

	@Transactional
	public void deleteTestRecord(Long batchId, Long testId) {

		TestRecord record = testRecordRepository.findByTestIdAndBatch_BatchId(testId, batchId)
				.orElseThrow(() -> new RuntimeException("Test record not found with ID: " + testId));

		testRecordRepository.delete(record);
	}

	@Transactional(readOnly = true)
	public List<TestRecordResponse> getTestsByBatch(Long batchId) {

		if (!batchRepository.existsById(batchId)) {
			throw new RuntimeException("Batch not found with ID: " + batchId);
		}

		return testRecordRepository.findByBatch_BatchId(batchId).stream().map(this::mapToResponse).toList();
	}

	@Transactional(readOnly = true)
	public List<TestRecordResponse> getTestsByPipe(Long pipeId) {

		if (!heatPipeRepository.existsById(pipeId)) {
			throw new RuntimeException("Pipe not found with ID: " + pipeId);
		}

		return testRecordRepository.findByHeatPipe_PipeId(pipeId).stream().map(this::mapToResponse).toList();
	}

	private TestRecordResponse mapToResponse(TestRecord record) {

		return new TestRecordResponse(record.getTestId(), record.getBatch().getBatchId(),
				record.getBatch().getBatchNumber(), record.getHeatPipe().getPipeId(),
				record.getHeatPipe().getPipeNumber(), record.getTestNumber(), record.getAngle(), record.getPowerW(),
				record.getVoltageV(), record.getCurrentA(), record.getHotSideT1(), record.getColdSideT2(),
				record.getAmbientT3(), record.getDeltaT(), record.getDurationMinutes(), record.getTestedAt());
	}
}
