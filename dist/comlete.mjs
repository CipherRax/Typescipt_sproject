import inquirer from "inquirer";
async function getAnswers() {
    const time = new Date();
    const answers = await inquirer.prompt([
        {
            type: "input",
            name: "hobby",
            message: "Whats your hobby",
        },
        {
            type: "list",
            name: "education",
            message: "Level of education",
            choices: ["pr", "sc", "un"],
        },
    ]);
    console.log(`::${time.toLocaleTimeString()}:: hobbyby=> ${answers.hobby}
     \nEducation Level=> ${answers.education}`);
}
getAnswers();
//# sourceMappingURL=comlete.mjs.map