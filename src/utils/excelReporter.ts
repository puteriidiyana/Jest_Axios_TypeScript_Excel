import * as fs from "fs";
import ExcelJS from "exceljs";

async function generateExcelReport() {
  const reportPath = "report.json";
  if (!fs.existsSync(reportPath)) {
    console.error("❌ report.json not found. Run tests first!");
    return;
  }

  const reportData = JSON.parse(fs.readFileSync(reportPath, "utf-8"));

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Test Report");

  // === Adjusted Header ===
  worksheet.columns = [
    { header: "Test Case ID", key: "id", width: 15 },
    { header: "Type of Flow", key: "flow", width: 20 },
    { header: "Module", key: "module", width: 20 },
    { header: "Endpoint", key: "endpoint", width: 25 },
    { header: "Method", key: "method", width: 10 },
    { header: "Precondition", key: "precondition", width: 25 },
    { header: "Test Steps", key: "steps", width: 40 },
    { header: "Request Payload", key: "payload", width: 40 },
    { header: "Expected Result", key: "expected", width: 30 },
    { header: "Actual Result", key: "actual", width: 30 },
    { header: "Remark", key: "remark", width: 20 },
  ];

  // === Example Auto-Fill ===
  let caseCounter = 1;
  reportData.testResults.forEach((file: any) => {
    file.assertionResults.forEach((test: any) => {
      const isPassed = test.status === "passed";

      // Try detect method + endpoint (kalau ada dalam nama test case)
      const methodMatch = test.title.match(/^(GET|POST|PUT|DELETE)/i);
      const endpointMatch = test.title.match(/\/[a-zA-Z0-9/]+/);

      // Dummy payload (kalau ada POST/PUT test, auto-fill contoh data)
      let payload = "";
      if (/POST/i.test(test.title)) {
        payload = JSON.stringify({ name: "test user", job: "qa" });
      } else if (/PUT/i.test(test.title)) {
        payload = JSON.stringify({ name: "neo", job: "zion leader" });
      }

      worksheet.addRow({
        id: "TC-" + String(caseCounter++).padStart(3, "0"),
        flow: "API Automation",
        module: "User",
        endpoint: endpointMatch ? endpointMatch[0] : "-",
        method: methodMatch ? methodMatch[0] : "-",
        precondition: "API server available",
        steps: test.title,
        payload: payload,
        expected: "Should return correct response",
        actual: isPassed ? "As expected" : "Mismatch",
        remark: isPassed ? "PASS" : "FAIL",
      });
    });
  });

  // === Apply styling (optional) ===
  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) {
      row.font = { bold: true };
      row.alignment = { horizontal: "center" };
    }
    const remarkCell = row.getCell(11);
    if (remarkCell.value === "PASS") {
      remarkCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFB7E1CD" },
      }; // green
    } else if (remarkCell.value === "FAIL") {
      remarkCell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FFF4C7C3" },
      }; // red
    }
  });

  // === Add timestamp to file name ===
  const timestamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 12);
  const fileName = `test-results/TestReport_${timestamp}.xlsx`;
  // Save
  await workbook.xlsx.writeFile(fileName);
  console.log(`✅ Excel report generated: ${fileName}`);
}

generateExcelReport();
