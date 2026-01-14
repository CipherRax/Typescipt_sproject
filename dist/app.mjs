import inquirer from "inquirer";
import { rename } from "node:fs";
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path/win32";
async function sortDirectory(getPath) {
    try {
        //Get all files
        const files = await readdir(getPath);
        for (const file of files) {
            const oldPath = path.join(getPath, file);
            const fileStat = await stat(oldPath);
            if (fileStat.isDirectory())
                continue;
            //Get the folder name based on extention
            const ext = path.extname(file).slice(1).toLowerCase() || "no-extension";
            const folderPath = path.join(getPath, ext);
            //Create a sub-folder if it does not exist
            await mkdir(folderPath, { recursive: true });
            //Move the files
            const newPath = path.join(folderPath, file);
            rename(oldPath, newPath, (err) => {
                if (err)
                    throw err;
                console.log("Rename complete!");
            });
            console.log(`Moved ${file} -> ${ext}/`);
        }
        console.log("Sorting completeed !");
    }
    catch (error) {
        console.log("Error Sorting the files: ", error);
    }
}
async function getFileName() {
    const answer = await inquirer.prompt([
        {
            type: "input",
            name: "fileName",
            message: "Enter path :>",
        },
    ]);
    sortDirectory(answer.fileName);
}
getFileName();
//# sourceMappingURL=app.mjs.map