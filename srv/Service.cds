using { excel.db as db} from '../db/schema';

service Excel {
    entity files as projection on db.Files;
      annotate files with @Core.MediaType: mimeType;
}

