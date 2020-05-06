--------------------------------------------------------
--  File created - Wednesday-May-06-2020   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for Table OVERALL_DATA
--------------------------------------------------------

  CREATE TABLE "PPLSCPJ"."OVERALL_DATA" 
   (	"XREF_ID" VARCHAR2(5 BYTE), 
	"XREF_SEQ" VARCHAR2(2 BYTE), 
	"CURRENT_ROUTING" VARCHAR2(20 BYTE), 
	"STATUS" VARCHAR2(2 BYTE), 
	"PROCESS_TYPE" VARCHAR2(3 BYTE), 
	"JOINT_NO" VARCHAR2(20 BYTE), 
	"HULL" VARCHAR2(20 BYTE)
   ) SEGMENT CREATION IMMEDIATE 
  PCTFREE 10 PCTUSED 40 INITRANS 1 MAXTRANS 255 NOCOMPRESS LOGGING
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM" ;
REM INSERTING into PPLSCPJ.OVERALL_DATA
SET DEFINE OFF;
--------------------------------------------------------
--  Constraints for Table OVERALL_DATA
--------------------------------------------------------

  ALTER TABLE "PPLSCPJ"."OVERALL_DATA" MODIFY ("XREF_SEQ" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."OVERALL_DATA" MODIFY ("XREF_ID" NOT NULL ENABLE);
