--------------------------------------------------------
--  DDL for Table LOGS
--------------------------------------------------------

CREATE TABLE "PPLSCPJ"."LOGS"
(
    "LOG_ID"        NUMBER NOT NULL,
    "LOG_TIME"      TIMESTAMP NOT NULL,
    "XREF_ID"       VARCHAR2(16 BYTE),
    "XREF_SEQ"      VARCHAR2(3 BYTE),
    "PROCESS_TYPE"  VARCHAR2(20 BYTE),
    "USERNAME"      VARCHAR2(20 BYTE),
    "BADGE"         VARCHAR2(20 BYTE),
    "TYPE"          VARCHAR2(50 BYTE),
    "ERROR_CODE"    VARCHAR2(50 BYTE),
    "DESCRIPTION"   VARCHAR2(1000 BYTE),
    "COMMENTS"      VARCHAR2(1000 BYTE),
    "PRIORITY"      VARCHAR2(20 BYTE),
    "NOTES"         VARCHAR2(500 BYTE)
)
TABLESPACE "SYSTEM";

--------------------------------------------------------
-- Constraints
--------------------------------------------------------
ALTER TABLE "PPLSCPJ"."LOGS"
ADD CONSTRAINT "LOGS_PK" PRIMARY KEY ("LOG_ID");