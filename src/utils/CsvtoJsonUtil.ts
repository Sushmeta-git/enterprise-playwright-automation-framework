
import * as fs from 'fs';
import path from 'path';
const CSVToJSON = (data: string, delimiter = ","): Record<string, string>[] => {
  const rows = data.split(/\r?\n/).filter((row) => row.trim().length > 0);
  const titles = rows.shift()?.split(delimiter) ?? [];

  return rows.map((row) => {
    const values = row.split(delimiter);
    return titles.reduce<Record<string, string>>((result, title, index) => {
      result[title.trim()] = (values[index] ?? "").trim();
      return result;
    }, {});
  });
};



//   console.log(CSVToJSON('col1,col2\na,b\nc,d'));
// Example usage
const currentDir = __dirname;
// Go one level above (back to 'src')
const srcDir = path.resolve(currentDir, "..");

const testdataDir = path.resolve(srcDir, "tests", "testdata");

export const convertCsvFileToJsonFile = (
  csvFileName: string,
  jsonFileName: string,
  delimiter = ","
): void => {
  const csvFilePath = path.join(testdataDir, csvFileName);
  const jsonFilePath = path.join(testdataDir, jsonFileName);
  const csvData = fs.readFileSync(csvFilePath, "utf8");
  const jsonData = CSVToJSON(csvData, delimiter);

  fs.writeFileSync(jsonFilePath, JSON.stringify(jsonData, null, 2));
  console.log(`Conversion completed. JSON data written to: ${jsonFilePath}`);
};