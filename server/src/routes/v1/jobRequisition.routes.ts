import { Router } from 'express';
import { JobRequisitionController } from '@/controllers/jobRequisition.controller';
import { JobRequisitionService } from '@/services/jobRequisition.service';
import { validateRequest } from '@/middleware/validateRequest';
import {
  createJobRequisitionSchema,
  updateJobRequisitionSchema,
  getJobRequisitionSchema,
  deleteJobRequisitionSchema,
} from '@/validators/jobRequisition.validator';

const router = Router();
const jobRequisitionController = new JobRequisitionController(new JobRequisitionService());

router.post(
  '/',
  validateRequest(createJobRequisitionSchema),
  jobRequisitionController.createJobRequisition
);

router.get('/', jobRequisitionController.getAllJobRequisitions);

router.get('/my', jobRequisitionController.getMyJobRequisitions);

router.get(
  '/:id',
  validateRequest(getJobRequisitionSchema),
  jobRequisitionController.getJobRequisitionById
);

router.put(
  '/:id',
  validateRequest(updateJobRequisitionSchema),
  jobRequisitionController.updateJobRequisition
);

router.delete(
  '/:id',
  validateRequest(deleteJobRequisitionSchema),
  jobRequisitionController.deleteJobRequisition
);

export default router;
