--------------------------------------------------------
--  File created - Thursday-December-18-2025   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for Table ERROR_CODES
--------------------------------------------------------

  CREATE TABLE "PPLSCPJ"."ERROR_CODES" 
   (	"ERROR_ID" NUMBER, 
	"CODE" VARCHAR2(50 BYTE), 
	"TYPE" VARCHAR2(50 BYTE), 
	"DESCRIPTION" VARCHAR2(2000 BYTE), 
	"CREATED_DATE" DATE, 
	"STATUS" VARCHAR2(50 BYTE)
   ) SEGMENT CREATION IMMEDIATE 
  PCTFREE 10 PCTUSED 40 INITRANS 1 MAXTRANS 255 NOCOMPRESS LOGGING
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM" ;
REM INSERTING into PPLSCPJ.ERROR_CODES
SET DEFINE OFF;
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,DESCRIPTION,CREATED_DATE,STATUS) values (1,'001','ERROR','This is first error code test',to_date('18-DEC-25','DD-MON-RR'),'LOW');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,DESCRIPTION,CREATED_DATE,STATUS) values (2,'002','ERROR','This is Second error code test',to_date('18-DEC-25','DD-MON-RR'),'LOW');
Insert into PPLSCPJ.ERROR_CODES (ERROR_ID,CODE,TYPE,DESCRIPTION,CREATED_DATE,STATUS) values (3,'002','DUPLICATE','This is Duplicate Second error code test',to_date('18-DEC-25','DD-MON-RR'),'HIGH');
--------------------------------------------------------
--  Constraints for Table ERROR_CODES
--------------------------------------------------------

  ALTER TABLE "PPLSCPJ"."ERROR_CODES" MODIFY ("CREATED_DATE" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ERROR_CODES" MODIFY ("ERROR_ID" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ERROR_CODES" MODIFY ("CODE" NOT NULL ENABLE);
