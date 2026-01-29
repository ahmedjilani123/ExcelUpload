namespace excel.db;

entity Files {
    key ID:UUID;
    fileName : String;
    fileType : String  @Core.IsMediaType;

    content  : LargeBinary
    @Core.MediaType                  : fileType
    @Core.ContentDisposition.Filename: fileName;
}
