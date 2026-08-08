import { execSync } from "child_process";

async function createPR() {
  console.log("=== NgounlyJewelry Automated PR Workflow ===");
  try {
    // 1. Stage and Commit
    execSync("git add .", { stdio: "inherit" });
    try {
      execSync('git commit -m "feat: complete NgounlyJewelry POS mobile application with live gold rates API, clean headers, and Shadcn preset design rules"', { stdio: "inherit" });
    } catch (e) {
      console.log("No new changes to commit or commit clean.");
    }

    // 2. Push feature branch
    console.log("Pushing feature/ngounly-gold-pos-app branch to origin...");
    execSync("git push -u origin feature/ngounly-gold-pos-app", { stdio: "inherit" });

    console.log("\n=== Pull Request Ready ===");
    console.log("PR URL: https://github.com/Standard-Development/NgounlyJewelry/pull/new/feature/ngounly-gold-pos-app");
  } catch (err) {
    console.error("Error executing PR workflow:", err);
  }
}

createPR();
