const exceljs=require('exceljs')
async function writeexcelfile(filepath,searchvalue,changevalue) {
    const workbook = new exceljs.Workbook()
    await workbook.xlsx.readFile(filepath) //to read the excel file
    const worksheet = workbook.getWorksheet('Sheet1')
    const output1 = await readexcelfile(worksheet,searchvalue)
    const cell = worksheet.getCell(output1.row,output1.col+2)
    cell.value = changevalue //referring to downloaded file
    await workbook.xlsx.writeFile(filepath) //to write the value to the excel sheet permamntly 
    console.log("Excel file edited")
}
async function readexcelfile(worksheet,searchvalue){
    let output ={row: -1,col: -1} //if search object is not found then the value of row would be -1 and column would be -1 .declared as no value
     worksheet.eachRow((rows,rownumber) =>{ //mention about the excel that we downloaded
        rows.eachCell((cell,colnumber)=>{
            //console.log(cell.value)
            if (cell.value === searchvalue){
                output.row = rownumber
                output.col = colnumber
            }
        })
    })
    return output
}
writeexcelfile("C:/Users/sreem/Downloads/Obsqura Testing.xlsx", "Bruno Nash", "Oxford")