--------------------------------------------------------
--  File created - Wednesday-January-21-2026   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for Table ERROR_CODES
--------------------------------------------------------

  CREATE TABLE "PPLSCPJ"."ERROR_CODES" 
   (	"ERROR_ID" NUMBER, 
	"CODE" VARCHAR2(50 BYTE), 
	"TYPE" VARCHAR2(50 BYTE), 
	"CATEGORY" VARCHAR2(50 BYTE), 
	"DESCRIPTION" VARCHAR2(1000 BYTE), 
	"PROCESS_TYPE" VARCHAR2(20 BYTE), 
	"PRIORITY" VARCHAR2(20 BYTE), 
	"STATUS" VARCHAR2(20 BYTE), 
	"CREATED_DATE" TIMESTAMP (6) DEFAULT CURRENT_TIMESTAMP, 
	"NOTES" VARCHAR2(1000 BYTE)
   ) SEGMENT CREATION IMMEDIATE 
  PCTFREE 10 PCTUSED 40 INITRANS 1 MAXTRANS 255 NOCOMPRESS LOGGING
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM" ;
REM INSERTING into PPLSCPJ.ERROR_CODES
SET DEFINE OFF;
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (1,'XREF001','ERROR','XREF','The XREF is not found.  Please verify XREF entry.','ALL','LOW','LOG',to_timestamp('18-JAN-26 12.49.23.029000000 PM','DD-MON-RR HH.MI.SSXFF AM'),'This error is seen when the user searches on a incorrect XREF value.');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (2,'XREF002','ERROR','XREF','The record is not found. Please verify search criteria','ALL','LOW','LOG',to_timestamp('18-JAN-26 12.47.30.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),'This error is seen when the user searches on a incorrect joint and hull combination.');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (3,'MCPJXREF003','ERROR','MCPJXREF','The joint record initialization cannot be undone due to completed routings(s).  Please alert Supervision of the issue.','ALL','MEDIUM','LOG',to_timestamp('08-JAN-26 02.33.50.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),'Error on Convert to Desktop or Uninitialize call?');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (4,'MCPJXREF004','ERROR','MCPJXREF','The Cut Chit cannot be performed due to an open Editorial Update.  Please alert Supervision of the issue.','ALL','MEDIUM','LOG',to_timestamp('08-JAN-26 02.38.53.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),'Error when the user tries to perform a cut chit while a AUE is still in progress.');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (5,'MCPJXREF005','ERROR','MCPJXREF','Editorial update is not permitted when the RECORD REVIEW routing is in progress. Please alert Supervision of the issue','ALL','MEDIUM','LOG',to_timestamp('08-JAN-26 02.38.53.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),null);
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (6,'MCPJXREF006','ERROR','MCPJXREF','Prev signatures cannot be
completed when no routings are
selected. Please alert Supervision
of the issue','ALL','MEDIUM','LOG',to_timestamp('08-JAN-26 02.38.53.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),null);
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (7,'MCPJXREF007','ERROR','MCPJXREF','Prev signatures cannot be
completed when routings are
selecte d in non sequential order.
Please alert Supervision of the
issue','ALL','MEDIUM','LOG',to_timestamp('08-JAN-26 02.38.53.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),null);
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (8,'MCPJP2001','ERROR','MCPJP2','The consumable insert material type
is not
a compatible material type for use with
DYPN 1234XYZ. Please verify the
consumable insert material type of the
material and alert Supervision of the issue
prior to proceeding.','P2','MEDIUM','LOG',to_timestamp('18-JAN-26 12.49.45.815000000 PM','DD-MON-RR HH.MI.SSXFF AM'),'If the “JI material type 1” field is not validated against the entered consumable insert material type, an error message will appear.');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (9,'MCPJP2002','ERROR','MCPJP2','The consumable insert material type is not
a compatible material type for use with
DYPN 6789ABC . Please verify the
consumable insert material type of the
material and alert Supervision of the issue
prior to proceeding.','P2','MEDIUM','LOG',to_timestamp('08-JAN-26 02.38.53.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),'If the “JI material type 2” field is not validated against the entered consumable insert material type, an error message will appear.');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (10,'MCPJP2003','ERROR','MCPJP2','The user attempting to sign this routing is not qualified to do so. Please alert Supervision of the issue.','P2','MEDIUM','LOG',to_timestamp('08-JAN-26 02.38.53.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),'If the “JI material type 2” field is not validated against the entered consumable insert material type, an error message will appear.');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,CATEGORY,DESCRIPTION,PROCESS_TYPE,PRIORITY,STATUS,CREATED_DATE,NOTES) values (11,'MCPJP2006','ERROR','MCPJP2','The removed cleanliness plug serial
number entry does not match the installed
cleanliness plug serial number. Please verify
the removed cleanliness plug serial number
and alert Supervision of the issue prior to
proceeding.','P2','MEDIUM','LOG',to_timestamp('08-JAN-26 02.38.53.000000000 PM','DD-MON-RR HH.MI.SSXFF AM'),'If the “JI material type 2” field is not validated against the entered consumable insert material type, an error message will appear.');
--------------------------------------------------------
--  DDL for Index ERROR_CODES_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "PPLSCPJ"."ERROR_CODES_PK" ON "PPLSCPJ"."ERROR_CODES" ("ERROR_ID") 
  PCTFREE 10 INITRANS 2 MAXTRANS 255 COMPUTE STATISTICS 
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM" ;
--------------------------------------------------------
--  DDL for Trigger ERRORIDS_ON_INSERT
--------------------------------------------------------

  CREATE OR REPLACE TRIGGER "PPLSCPJ"."ERRORIDS_ON_INSERT" 
  BEFORE INSERT ON ERROR_CODES
  FOR EACH ROW
    WHEN (NEW.error_id IS NULL) BEGIN
  SELECT errorid_sequence.nextval
  INTO :new.error_id
  FROM dual;
END;

/
ALTER TRIGGER "PPLSCPJ"."ERRORIDS_ON_INSERT" ENABLE;
--------------------------------------------------------
--  Constraints for Table ERROR_CODES
--------------------------------------------------------

  ALTER TABLE "PPLSCPJ"."ERROR_CODES" ADD CONSTRAINT "ERROR_CODES_PK" PRIMARY KEY ("ERROR_ID")
  USING INDEX PCTFREE 10 INITRANS 2 MAXTRANS 255 COMPUTE STATISTICS 
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM"  ENABLE;
  ALTER TABLE "PPLSCPJ"."ERROR_CODES" MODIFY ("CREATED_DATE" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ERROR_CODES" MODIFY ("STATUS" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ERROR_CODES" MODIFY ("ERROR_ID" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ERROR_CODES" MODIFY ("CODE" NOT NULL ENABLE);
