--------------------------------------------------------
--  File created - Friday-November-12-2021   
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
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FIT','S','Regular','P2','P2_FIT_SIGN','P2 Fitter Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('REFIT','S','Regular','P2','P2_REFIT_SIGN','P2 Re-Fitter Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('GRADE A','S','Regular','P2','P2_GRADE_A_SIGN','P2 Grade A Final Closure Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PRE-TACK INSP','S','Regular','P2','P2_PRE_TACK_SIGN','P2 Pre-Tack Fit Up Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('TACK','S','Regular','P2','P2_TACK_SIGN','P2 Tack Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('POST TACK INSP','S','Regular','P2','P2_POST_TACK_SIGN','P2 Post Tack Dimensional Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('BUDDY CHECK','S','Regular','P2','P2_BUDDY_CHECK_SIGN','P2 Bend Data Buddy Check Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD ROOT','S','Regular','P2','P2_WELD_ROOT_SIGN','P2 Weld Root Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT NDT','S','Regular','P2','P2_ROOT_NDT_SIGN','P2 Root NDT Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT UNSAT CORRECTED','S','Regular','P2','P2_ROOT_UNSAT_CORRECTED_SIGN','P2 Root Unsat Corrected Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD INT OR FINAL','S','Regular','P2','P2_WELD_INT_OR_FINAL_SIGN','P2 Weld Intermediate or Final Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FIT','Z','Regular','P2','P2_FIT_PARTIAL','P2 Fitter Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FINAL NDT','S','Regular','P2','P2_FINAL_NDT_SIGN','P2 Final NDT Inspection Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNSAT CORRECTED','S','Regular','P2','P2_UNSAT_CORRECTED_SIGN','P2 Unsat Corrected Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FIT','K','Regular','P2','P2_FIT_KICK','P2 Fitter Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('REFIT','K','Regular','P2','P2_REFIT_KICK','P2 Re-Fitter Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('GRADE A','K','Regular','P2','P2_GRADE_A_KICK','P2 Grade A Final Closure Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PRE-TACK INSP','K','Regular','P2','P2_PRE_TACK_KICK','P2 Pre-Tack Fit Up Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('TACK','K','Regular','P2','P2_TACK_KICK','P2 Tack Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('POST TACK INSP','K','Regular','P2','P2_POST_TACK_KICK','P2 Post Tack Dimensional Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('BUDDY CHECK','K','Regular','P2','P2_BUDDY_CHECK_KICK','P2 Bend Data Buddy Check Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD ROOT','K','Regular','P2','P2_WELD_ROOT_KICK','P2 Weld Root Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT NDT','K','Regular','P2','P2_ROOT_NDT_KICK','P2 Root NDT Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT UNSAT CORRECTED','K','Regular','P2','P2_ROOT_UNSAT_CORRECTED_KICK','P2 Root Unsat Corrected Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD INT OR FINAL','K','Regular','P2','P2_WELD_INT_OR_FINAL_KICK','P2 Weld Intermediate or Final Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('REFIT','Z','Regular','P2','P2_REFIT_PARTIAL','P2 Re-Fitter Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FINAL NDT','K','Regular','P2','P2_FINAL_NDT_KICK','P2 Final NDT Inspection Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNSAT CORRECTED','K','Regular','P2','P2_UNSAT_CORRECTED_KICK','P2 Unsat Corrected Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FIT','VAL','Validation','P2','P2_FIT_NOT_QUAL','P2 Fitter Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('REFIT','VAL','Validation','P2','P2_REFIT_NOT_QUAL','P2 Re-Fitter Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PRE-TACK INSP','VAL','Validation','P2','P2_PRE_TACK_NOT_QUAL','P2 Pre-Tack Fit Up Inspection Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('TACK','VAL','Validation','P2','P2_TACK_NOT_QUAL','P2 Tack Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('POST TACK','VAL','Validation','P2','P2_POST_TACK_NOT_QUAL','P2 Post Tack Dimensional Inspection Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD ROOT','VAL','Validation','P2','P2_WELD_ROOT_NOT_QUAL','P2 Weld Root Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT NDT','VAL','Validation','P2','P2_ROOT_NDT_NOT_QUAL','P2 Root NDT Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('GRADE A','Z','Regular','P2','P2_GRADE_A_PARTIAL','P2 Grade A Final Closure Inspection Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PRE-TACK INSP','Z','Regular','P2','P2_PRE_TACK_PARTIAL','P2 Pre-Tack Fit Up Inspection Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('TACK','Z','Regular','P2','P2_TACK_PARTIAL','P2 Tack Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('POST TACK INSP','Z','Regular','P2','P2_POST_TACK_PARTIAL','P2 Post Tack Dimensional Inspection Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('BUDDY CHECK','Z','Regular','P2','P2_BUDDY_CHECK_PARTIAL','P2 Bend Data Buddy Check Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD ROOT','Z','Regular','P2','P2_WELD_ROOT_PARTIAL','P2 Weld Root Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT NDT','Z','Regular','P2','P2_ROOT_NDT_PARTIAL','P2 Root NDT Inspection Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT UNSAT CORRECTED','Z','Regular','P2','P2_ROOT_UNSAT_CORRECTED_PARTIAL','P2 Root Unsat Corrected Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('WELD INT OR FINAL','Z','Regular','P2','P2_WELD_INT_OR_FINAL_PARTIAL','P2 Weld Intermediate or Final Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('FINAL NDT','Z','Regular','P2','P2_FINAL_NDT_PARTIAL','P2 Final NDT Inspection Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('UNSAT CORRECTED','Z','Regular','P2','P2_UNSAT_CORRECTED_PARTIAL','P2 Unsat Corrected Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('ROOT UNSAT CORRECTED','VAL','Validation','P2','P2_ROOT_UNSAT_CORRECTED_NOT_QUAL','P2 Root Unsat Corrected Not Qualified','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY PRE','S','Regular','POLY','POLY_PLY_PRE_SIGN','POLY Ply Pre Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY LAYER','S','Regular','POLY','POLY_PLY_LAYER_SIGN','POLY Ply Layer Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY CHECK','S','Regular','POLY','POLY_PLY_CHECK_SIGN','POLY Ply Check Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('NQCI','S','Regular','POLY','POLY_NQCI_SIGN','POLY NQCI Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('NQCE','S','Regular','POLY','POLY_NQCE_SIGN','POLY NQCE Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY CHECK','K','Regular','POLY','POLY_PLY_CHECK_KICK','POLY Ply Check Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY CHECK','Z','Regular','POLY','POLY_PLY_CHECK_PARTIAL','POLY Ply Check Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY LAYER','K','Regular','POLY','POLY_PLY_LAYER_KICK','POLY Ply Layer Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY LAYER','Z','Regular','POLY','POLY_PLY_LAYER_PARTIAL','POLY Ply Layer Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY PRE','K','Regular','POLY','POLY_PLY_PRE_KICK','POLY Ply Pre Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('PLY PRE','Z','Regular','POLY','POLY_PLY_PRE_PARTIAL','POLY Ply Pre Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('NQCI','K','Regular','POLY','POLY_NQCI_KICK','POLY NQCI Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('NQCI','Z','Regular','POLY','POLY_NQCI_PARTIAL','POLY NQCI Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('NQCE','K','Regular','POLY','POLY_NQCE_KICK','POLY NQCE Kicked','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
Insert into PPLSCPJ.KAFKA_CODES (ACTION,SIGN_TYPE,SIGN_DETAILS,PROCESS_TYPE,EVENT_CODE,EVENT_DETAILS,URL) values ('NQCE','Z','Regular','POLY','POLY_NQCE_PARTIAL','POLY NQCE Partial Signed','https://ebdtw-dev.ebnet.gdeb.com/OCIKafka_Server/cpj/produce');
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
