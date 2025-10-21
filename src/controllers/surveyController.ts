import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import { SURVEY_QUESTIONS } from "../types/survey";
import { SurveySubmissionInput } from "../validation/survey";

const prisma = new PrismaClient();

export const surveyController = {
  // Submit survey response
  async submitSurvey(req: Request, res: Response, next: NextFunction) {
    try {
      const data: SurveySubmissionInput = req.body;

      const surveyResponse = await prisma.surveyResponse.create({
        data: {
          name: data.personalInfo.name,
          email: data.personalInfo.email,
          phone: data.personalInfo.phone,
          category: data.category,
          question: data.question,
          answer: data.answer,
        },
      });

      res.status(201).json({
        success: true,
        message: "Resposta da pesquisa registrada com sucesso",
        data: {
          id: surveyResponse.id,
          category: surveyResponse.category,
          submittedAt: surveyResponse.createdAt,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // Get available questions
  async getQuestions(req: Request, res: Response, next: NextFunction) {
    try {
      res.json({
        success: true,
        data: SURVEY_QUESTIONS,
      });
    } catch (error) {
      next(error);
    }
  },

  // Get all responses (for admin purposes)
  async getResponses(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const skip = (page - 1) * limit;

      const [responses, total] = await Promise.all([
        prisma.surveyResponse.findMany({
          skip,
          take: limit,
          orderBy: { createdAt: "desc" },
        }),
        prisma.surveyResponse.count(),
      ]);

      res.json({
        success: true,
        data: {
          responses,
          pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit),
          },
        },
      });
    } catch (error) {
      next(error);
    }
  },

  // Get survey statistics
  async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      const [totalResponses, categoryStats, recentResponses] =
        await Promise.all([
          prisma.surveyResponse.count(),
          prisma.surveyResponse.groupBy({
            by: ["category"],
            _count: {
              category: true,
            },
          }),
          prisma.surveyResponse.count({
            where: {
              createdAt: {
                gte: new Date(Date.now() - 24 * 60 * 60 * 1000), // Last 24 hours
              },
            },
          }),
        ]);

      const categoryBreakdown = categoryStats.reduce((acc, stat) => {
        acc[stat.category] = stat._count.category || 0;
        return acc;
      }, {} as Record<string, number>);

      res.json({
        success: true,
        data: {
          totalResponses,
          recentResponses,
          categoryBreakdown,
          averagePerDay:
            totalResponses > 0 ? Math.round(totalResponses / 7) : 0, // Assuming 7 days
        },
      });
    } catch (error) {
      next(error);
    }
  },
};
