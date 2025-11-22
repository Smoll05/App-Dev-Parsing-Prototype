import express from "express"; 
import cors from "cors";
import fs from 'node:fs/promises';
import type { Request, Response } from "express";
import { runCli, type CliOptions } from "repomix";

const app = express();
app.use(cors({
  origin: "http://localhost:5173" 
}));
app.use(express.json());

app.post("/process-repo", async (req: Request, res: Response) => {
  try {
    const repoUrl = req.body.url;
    const outputFilePath = "parse-output.txt";

    console.log(repoUrl);

    if (!repoUrl) {
      return res.status(400).json({ error: "repoUrl is required" });
    }

    const options: CliOptions = {
      remote: repoUrl,
      output: outputFilePath,
      compress: true,
      style: "markdown",
      quiet: true
    };

    const result = await runCli(["."], process.cwd(), options);
    const content = await fs.readFile(outputFilePath, 'utf-8');

    res.json({
      content: content,
      metadata: result
    });
    
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to process repo" });
  }
});

app.listen(5000, () => {
  console.log("🚀 Express server running on http://localhost:5000");
});
