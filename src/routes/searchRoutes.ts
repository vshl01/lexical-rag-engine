import { Router } from "express";
import { SearchController } from "../controllers/searchController.js";

export function createSearchRoutes(searchController: SearchController): Router {
  const router = Router();

  router.post("/search", searchController.search);
  router.post("/answers", searchController.getAnswers);

  return router;
}
