const cds = require('@sap/cds');
const readFile = require("read-excel-file/node");
// const XLSX = require("xlsx");
module.exports = class Excel extends cds.ApplicationService {
  init() {

    const { files } = cds.entities('Excel')

//  it is require for list report only if you are using freestyle then you used update method not a create method
  //   this.on('CREATE', files, async (req) => {
  //     const db = await cds.connect.to("db");
  //     const chunks = [];
  //     if(req.data.content){
  // for await (const chunk of req.data.content) {
  //       chunks.push(chunk);
  //     }
  //     // console.log(rows)
  //     const data = Buffer.concat(chunks);
  //     const readData = await readFile(data);
  //     }
    
  //     await db.run(req.query);
  //     return req.data;
  //   })
    
    this.on('UPDATE', files, async (req) => {
      const db = await cds.connect.to("db");
      const chunks = [];

      for await (const chunk of req.data.content) {
        chunks.push(chunk);
      }
      // console.log(rows)
      const data = Buffer.concat(chunks);
      const readData = await readFile(data);
      const [header,...body] = readData;
      const bodyData = body.map(([FileName,UserName,UserRole])=>({FileName,UserName,UserRole}));
      console.log(bodyData);
      await db.run(req.query);
      return req.data;
    })


    return super.init()
  }
}
