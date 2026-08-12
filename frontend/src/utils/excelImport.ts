import * as XLSX from "xlsx";
import type { Candidate } from "../types/candidates";

export async function readExcelFile(
  file: File
): Promise<Candidate[]> {

  const data =
    await file.arrayBuffer();

  const workbook =
    XLSX.read(data);

  const sheetName =
    workbook.SheetNames[0];

  const worksheet =
    workbook.Sheets[sheetName];

  const rows =
    XLSX.utils.sheet_to_json<any>(
      worksheet,
      {
        defval: "",
      }
    );

  const candidates: Candidate[] =
    rows.map((row, index) => {

      const firstName =
        row["First Name"] ||
        row["FirstName"] ||
        row["first_name"] ||
        "";

      const lastName =
        row["Last Name"] ||
        row["LastName"] ||
        row["last_name"] ||
        "";

      const fullName =
        `${firstName} ${lastName}`.trim();

              return {

        id: Date.now() + index,

        // Default Source (Change later if required)
        source: "LI-SY",

        recruiter: "SY",

        name:
          fullName ||
          row["Name"] ||
          row["Candidate Name"] ||
          "",

        designation:
          row["Current Title"] ||
          row["Current Designation"] ||
          row["Designation"] ||
          "",

        company:
          row["Current Company"] ||
          row["Company"] ||
          "",

        experience:
          row["Experience"] ||
          row["Years of Experience"] ||
          "",

        phone: String(

          row["Phone"] ||
          row["Phone Number"] ||
          row["Mobile"] ||
          ""

        ),

        email:
          row["Email"] ||
          row["Email Address"] ||
          "",

        location:
          row["Current Location"] ||
          row["Location"] ||
          "",

        linkedin:
          row["LinkedIn"] ||
          row["LinkedIn URL"] ||
          row["LinkedIn Profile"] ||
          row["Profile URL"] ||
          "",

        resumeUploaded: false,

        resumeName: "",

        resumeFile: null,

        resumeURL: "",

        currentCTC: "",

        expectedCTC: "",

        noticePeriod: "",

        reasonForChange: "",

        remarks: "",

        stage: "Unscreened Candidates",

        pipelineStage: "",

      };

          });

  return candidates;

}