import { createRouter } from "next-connect";
import controller from "infra/controller.js";
import migrationModel from "pages/model/migration.js";

const router = createRouter();

router.get(handleGet);
router.post(handlePost);

export default router.handler(controller.errorHandlers);

async function handleGet(req, res) {
  const pendingMigrations = await migrationModel.listPendingMigrations();
  return res.status(200).json(pendingMigrations);
}

async function handlePost(req, res) {
  const migratedMigrations = await migrationModel.runPendingMigrations();
  if (migratedMigrations.length > 0) {
    return res.status(201).json(migratedMigrations);
  }
  return res.status(200).json(migratedMigrations);
}
