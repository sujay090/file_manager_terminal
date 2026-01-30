// file manager system 
import fs from 'node:fs/promises'
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import chalk from "chalk";



const rl = readline.createInterface({ input, output });


async function menu() {
    const options = [
        'Create Folder ',
        'Rename Folder',
        'Delete Folder',
        'Create File',
        'Rename File',
        'Delete File',
        'List Items',
        'Write File',
        'Exit'
    ]
    console.clear();
    console.log(chalk.blue.bold(`\n 📂 File system manager \n`));
    options.forEach((option, index) => {
        console.log(chalk.yellow(`${index + 1} `) + chalk.white(option));
    });

    const userInput = await rl.question("Choose Your option 👍 : ");

    if (!userInput &&
        typeof userInput !== "string" &&
        ['1', '2', '3', '4', '5', '6', '7', '8', '9']
            .includes(userInput)
    ) {
        console.log(chalk.red("Please give a valid input!"));
        return menu();
    }

    switch (userInput) {
        case '1':
            // create Folder
            await creteFolder();
            break;
        case '2':
            await renameDir();
            break;
        case '3':
            await deleteDir();
            break;
        case '4':
            await createFile()
            break;
        case '5':
            await renameFile()
            break;
        case '6':
            await deleteFile()
            break;
        case '7':
            await listItems()
            break;
        case '8':
            await writeExistingFile()
            break;
        case '9':
            exit()
            break;
    }

    await rl.question(chalk.cyan("If you want to continue then press ENTER 💕"))
    menu();
}


async function creteFolder() {

    const folderPath = await rl.question(chalk.green('Folder Path :'));
    if (!folderPath) {
        console.log(chalk.red("Please Input right data "))
    }
    try {
        await fs.mkdir(folderPath, { recursive: true });
        console.log(chalk.green("Creat Folder Successfully ✅"));
    } catch (err) {
        throw new err
    }
}


async function createFile() {

    const filePath = await rl.question(chalk.gray("\n Enter File Path :"));
    const initialContent = await rl.question(chalk.cyan("\n Do you want to put any initial Content y/n: "));
    try {
        if (initialContent == "y") {
            const content = await rl.question(chalk.whiteBright("\n Please Enter your Initial content : \n"));
            if (!content) {
                content = "";
                await fs.writeFile(filePath, content);
            }
            await fs.writeFile(filePath, content);

        } else {
            await fs.writeFile(filePath, "");
        }
        console.log(chalk.green("Successfully crate File ✅"))
    } catch (err) {
        console.log(chalk.red("Somthing went wrong not create any file ❌"))
    }

}

async function renameDir() {

    const oldFolder = await rl.question(chalk.gray("\n Enter your old Folder Name :"));
    const newFolder = await rl.question(chalk.gray("\n Enter your new Folder Name :"));
    if (!oldFolder && !newFolder) {
        console.log(chalk.red("\n Please Enter right input "));
        return;
    }
    try {
        await fs.rename(oldFolder, newFolder);
        console.log(chalk.green("\n Successfully rename Folder name ✅ "));
    } catch (errr) {
        console.log(chalk.red("Somthing went wrong", errr.message))
    }
}


async function deleteDir() {

    const dirNamePath = await rl.question(chalk.green("Enter your Dir Path : 📁"));
    if (!dirNamePath) {
        throw new Error(chalk.red("Pleae give the dir path Name "));
    }
    try {
        await fs.rm(dirNamePath, { recursive: true });
        console.log(chalk.green("Successfully Delete Folder ✅"));
    } catch (err) {
        console.log(chalk.red(err.message));
    }
}


async function deleteFile() {
    const filePath = await rl.question(chalk.blue("Enter your file Path :"));
    if (!filePath) {
        console.log(chalk.red("File path should not Empty ❌"));
        return
    }
    try {
        await fs.unlink(filePath);
        console.log(chalk.green("File Deleted Successfully ✅"));
    } catch (err) {
        console.log(chalk.red("Somthing wen wrong to delete file ", err.message));
    }

}

async function renameFile() {
    const oldPathName = await rl.question(chalk.gray("\n Enter Your Old file Path : "));
    const newFilePath = await rl.question(chalk.gray("\n Enter your new file Name :"));
    if (!oldPathName && !newFilePath) {
        console.log(chalk.red("\n Please Enter right data "));
        return;
    }
    try {
        await fs.rename(oldPathName, newFilePath);
        console.log(chalk.green("\n Successfully change File Name ✅"))
    } catch (errr) {
        console.log(chalk.red("Somthing went wrong ❌ ", errr.message));
    }
}

async function listItems() {
    const pathName = await rl.question(chalk.gray("\n Enter your Path Name "));
    if (!pathName) {
        pathName = "./";
    }

    try {
        const items = await fs.readdir(pathName);
        for (let index = 0; index < items.length; index++) {
            const item = items[index];
            const stats = await fs.stat(`${pathName}/${item}`);
            if (stats.isFile()) {
                console.log(chalk.green(`${index + 1} 📑 ${item}`))
            } else {
                console.log(chalk.green(`${index + 1} 📁 ${item}`))
            }
        }

    } catch (err) {
        console.log(chalk.red("Somthing went wrong ", err.message));
    }
}


async function writeExistingFile() {
    const filePathName = await rl.question(chalk.gray("\n Please enter your file path name : "));
    const content = await rl.question("\nEnter your Content : \n");
    if (!filePathName) {
        console.log(chalk.red("\n Please Enter right input"))
        return;
    }
    try {
        await fs.appendFile(filePathName, `\n${content}`);
        console.log(chalk.green(' Succesfully write your file ✅ '))
    } catch (err) {
        console.log(chalk.red("Somthing went wrong ❌ ", err.message));
    }

}


function exit() {
    rl.close()
    console.log(chalk.green("Thank You ☺️ "))
    process.exit(1);
}


menu()