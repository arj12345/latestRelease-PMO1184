--------------------------------------------------------
--  File created - Thursday-July-01-2021   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for Table KAFKA_CODES
--------------------------------------------------------

  CREATE TABLE "PPLSCPJ"."KAFKA_CODES" 
   (	"ACTION" VARCHAR2(50 BYTE), 
	"SIGN_TYPE" VARCHAR2(20 BYTE), 
	"SIGN_DETAILS" VARCHAR2(50 BYTE), 
	"PROCESS_TYPE" VARCHAR2(20 BYTE), 
	"EVENT_CODE" VARCHAR2(64 BYTE), 
	"EVENT_DETAILS" VARCHAR2(128 BYTE), 
	"URL" VARCHAR2(128 BYTE)
   ) SEGMENT CREATION IMMEDIATE 
  PCTFREE 10 PCTUSED 40 INITRANS 1 MAXTRANS 255 NOCOMPRESS LOGGING
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM" ;
REM INSERTING into PPLSCPJ.KAFKA_CODES
SET DEFINE OFF;
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FIT','S','Regular','P2','1','P2 Fitter Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('REFIT','S','Regular','P2','2','P2 Re-Fitter Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('GRADE A','S','Regular','P2','3','P2 Grade A Final Closure Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PRE-TACK INSP','S','Regular','P2','4','P2 Pre-Tack Fit Up Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('TACK','S','Regular','P2','5','P2 Tack Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('POST TACK INSP','S','Regular','P2','6','P2 Post Tack Dimensional Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('BUDDY CHECK','S','Regular','P2','7','P2 Bend Data Buddy Check Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD ROOT','S','Regular','P2','8','P2 Weld Root Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT NDT','S','Regular','P2','9','P2 Root NDT Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT UNSAT CORRECTED','S','Regular','P2','10','P2 Remove Indications Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD INT OR FINAL','S','Regular','P2','11','P2 Weld Intermediate or Final Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FINAL NDT','S','Regular','P2','12','P2 Final NDT Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNSAT CORRECTED','S','Regular','P2','13','P2 Unsat Corrected Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FIT','K','Regular','P2','14','P2 Fitter Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('REFIT','K','Regular','P2','15','P2 Re-Fitter Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('GRADE A','K','Regular','P2','16','P2 Grade A Final Closure Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PRE-TACK INSP','K','Regular','P2','17','P2 Pre-Tack Fit Up Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('TACK','K','Regular','P2','18','P2 Tack Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('POST TACK INSP','K','Regular','P2','19','P2 Post Tack Dimensional Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('BUDDY CHECK','K','Regular','P2','20','P2 Bend Data Buddy Check Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD ROOT','K','Regular','P2','21','P2 Weld Root Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT NDT','K','Regular','P2','22','P2 Root NDT Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT UNSAT CORRECTED','K','Regular','P2','23','P2 Remove Indications Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD INT OR FINAL','K','Regular','P2','24','P2 Weld Intermediate or Final Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FINAL NDT','K','Regular','P2','25','P2 Final NDT Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNSAT CORRECTED','K','Regular','P2','26','P2 Unsat Corrected Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNKNOWN8','UNKNOWN8','UNKNOWN8','P2','27','P2 Fitter Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNKNOWN9','UNKNOWN9','UNKNOWN9','P2','28','P2 Re-Fitter Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNKNOWN3','UNKNOWN3','UNKNOWN3','P2','29','P2 Pre-Tack Fit Up Inspection Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNKNOWN4','UNKNOWN4','UNKNOWN4','P2','30','P2 Tack Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNKNOWN5','UNKNOWN5','UNKNOWN5','P2','31','P2 Post Tack Dimensional Inspection Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNKNOWN6','UNKNOWN6','UNKNOWN6','P2','32','P2 Weld Root Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNKNOWN7','UNKNOWN7','UNKNOWN7','P2','33','P2 Remove Indications Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafkaApp/kafka/cpj/messages');
--------------------------------------------------------
--  DDL for Index KAFKA_CODES_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "PPLSCPJ"."KAFKA_CODES_PK" ON "PPLSCPJ"."KAFKA_CODES" ("ACTION", "SIGN_TYPE", "SIGN_DETAILS", "PROCESS_TYPE") 
  PCTFREE 10 INITRANS 2 MAXTRANS 255 COMPUTE STATISTICS 
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM" ;
--------------------------------------------------------
--  Constraints for Table KAFKA_CODES
--------------------------------------------------------

  ALTER TABLE "PPLSCPJ"."KAFKA_CODES" ADD CONSTRAINT "KAFKA_CODES_PK" PRIMARY KEY ("ACTION", "SIGN_TYPE", "SIGN_DETAILS", "PROCESS_TYPE")
  USING INDEX PCTFREE 10 INITRANS 2 MAXTRANS 255 COMPUTE STATISTICS 
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM"  ENABLE;
  ALTER TABLE "PPLSCPJ"."KAFKA_CODES" MODIFY ("PROCESS_TYPE" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."KAFKA_CODES" MODIFY ("SIGN_DETAILS" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."KAFKA_CODES" MODIFY ("SIGN_TYPE" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."KAFKA_CODES" MODIFY ("ACTION" NOT NULL ENABLE);
