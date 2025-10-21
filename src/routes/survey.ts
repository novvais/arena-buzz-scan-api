import { Router } from "express";
import { surveyController } from "../controllers/surveyController";
import { validateBody } from "../middleware/validation";
import { surveySubmissionSchema } from "../validation/survey";

const router = Router();

// POST /api/survey/submit - Submit survey response
router.post(
  "/submit",
  validateBody(surveySubmissionSchema),
  surveyController.submitSurvey
);

// GET /api/survey/questions - Get available questions
router.get("/questions", surveyController.getQuestions);

// GET /api/survey/responses - Get all responses (for admin purposes)
router.get("/responses", surveyController.getResponses);

// GET /api/survey/stats - Get survey statistics
router.get("/stats", surveyController.getStats);

export { router as surveyRoutes };
