--------------------------------------------------------
--  File created - Friday-February-27-2026   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for Table ROUTING_TYPE_OQES
--------------------------------------------------------

  CREATE TABLE "PPLSCPJ"."ROUTING_TYPE_OQES" 
   (	"ROUTING_TYPE" VARCHAR2(75 BYTE), 
	"PROCESS_TYPE" VARCHAR2(20 BYTE), 
	"OQE" VARCHAR2(75 BYTE), 
	"OQE_ORDER" NUMBER, 
	"OQE_REQUIRED" VARCHAR2(1 BYTE) DEFAULT 'N', 
	"OQE_DETAILS" VARCHAR2(1200 BYTE), 
	"OQE_VALIDATION_REQUIRED" VARCHAR2(1 BYTE) DEFAULT 'N', 
	"ADDITIONAL_REQUIREMENTS" VARCHAR2(2400 BYTE), 
	"OQE_DISPLAYNAME" VARCHAR2(255 BYTE), 
	"DISPLAY_TYPE" VARCHAR2(50 BYTE) DEFAULT 'TEXTFIELD', 
	"DROPDOWN_LIST" VARCHAR2(1200 BYTE), 
	"CONDITION" VARCHAR2(50 BYTE) DEFAULT 'NONE', 
	"DISPLAY_TYPE2" VARCHAR2(50 BYTE), 
	"MAX_LENGTH" NUMBER
   ) SEGMENT CREATION IMMEDIATE 
  PCTFREE 10 PCTUSED 40 INITRANS 1 MAXTRANS 255 
 NOCOMPRESS LOGGING
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1
  BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "PAPERLESS_CPJ" ;
REM INSERTING into PPLSCPJ.ROUTING_TYPE_OQES
SET DEFINE OFF;
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT SHOOTER','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT LAYER INSPECTION','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT KICK REWORK','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','FLEXHOSE','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY CHECK','POLY','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS RTI','LEADC4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADC4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FVT KICK REWORK','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND RTI','LEADL3','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADL6','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADB4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS TFA','LEADB4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS RTI','LEADB4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS IV INSP','LEADB4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','FLEXHOSE','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY CHECK','POLY','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCE','POLY','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB RTI','LEADF1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK 5XVT','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCE','POLY','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB RTI','LEADF1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK 5XVT','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL PT MT INSP','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PT MT KICK REWORK','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FILE RT FILM PACKS','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADC4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT LAYER INSPECTION','P1','EVAL_METHOD_USED',4,'Y','10% Evaluation Method Used?','N',null,'10% Evaluation Method Used?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','REMOVE_INDICATIONS',4,'Y','Remove Indications?','N','{

 "attributeGroups": [

    {

      "values": ["YES"],

      "action": "ENABLE",

      "childOQES": ["DEPTH_OF_EXCAVATION","REPAIR_WELDING_REQ"]

    }
,

  {

      "values": ["NO"],

      "action": "ENABLE",

      "childOQES": ["ADDT_WELDING_REQ"]

    }

  ]
,
  "defaultValue": "NO"

}','Remove Indications?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL PT MT INSP','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P2','NEW_MATERIAL_MEMBER2',3,'Y','Is this new material for part 2?','N','{
  "parentOQE": "IS_THIS_REFIT",
  "defaultValue": "NO"
}','Is this new material for part 2?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','WEI_NUMBER',4,'N',null,'N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','FL2',4,'N','Overall length of the first leg of a 90'' dogleg or single leg hose assembly
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches','N','{
"helperText": "Free hose length (visible hose) of the second leg of a dogleg hose assembly as installed.  (Note: This is only populated if there is a second leg of the Flex hose)"
,
  "parentOQE": "VENDOR_HOSE"
}','FL2','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT NDT','P1','ADDITIONAL_NDT_NEEDED',4,'N','Is additional NDT required for ROOT NDT layer?','N',null,'Is additional NDT required for ROOT NDT layer?','BOOLEAN',null,'MORE_ROOTNDT_NEEDED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','MULTI_PANEL_BAY_IDS',4,'Y','If part of Multi Panel Bay: List Panel Ids','N','{
  "parentOQE": "MULTI_PANEL_BAY",
  "defaultValue": ""
}','List Panel IDs','TEXTFIELD',null,'NONE',null,50);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','LAYER_THICKNESS1',4,'Y','For one thickness, Enter Depth: ("_ inches")','N','{
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":5,
  "allowNegative": false
}','Thickness 1','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','RIGID_BOARD_INSTALLED',4,'N','If type is "BEAD", Verify rigid board installation','N',null,'Verify rigid board installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','THICKNESS',4,'Y','Thickness','N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION",
  "allowZero": false,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}
','Layer Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADP1','POSITION',4,'Y','Position','N','{
"disableForCorrective": true
}','Position','DROPDOWN','FLAT, VERTICAL, HORIZONTAL, OVERHEAD','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','CPLT',4,'Y','CPLT','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','CPLT','TEXTFIELD',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','SF_VIS',4,'Y','SF VIS','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','SF VIS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADC4','POSITION',4,'Y','Position','N','{
"disableForCorrective": true
}','Position','DROPDOWN','FLAT, VERTICAL, HORIZONTAL, OVERHEAD','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS NQI FA','LEADC4','FLTN',4,'Y','FLTN','N',null,'FLTN','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','FIT_GAP',4,'Y','Fit Gap','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "specialRules": [
    {
      "secondaryIDNot": ["F4"],
      "action": "DISABLE"
    }
  ]
}','Fit Gap','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','PRE_HEAT_2',5,'Y','Pre-heat Member 2 Temperature','N',null,'Pre-heat part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','PRE_HEAT_2',8,'Y','Pre-heat Member 2 Temperature','N',null,'Pre-heat part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','PRE_HEAT_2',5,'Y','Pre-heat Member 2 Temperature','N',null,'Pre-heat part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','ACTUAL_WALL_THICK',18,'Y','WALL DMT, Block 8: Enter the design material thickness, such as 00.120. When the drawing requires that material thickness be measured at fitup (e.g., joint is fitting to fitting), enter 00.000.','N','{
"helperText":"Measured wall thickness dimension of both members (minimum reading)"
}','Wall thickness dim','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCE','POLY','VERIFIED_BEAD_TOTAL_THK',4,'Y','Verify Bead Total (inches)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify Bead Total (inches)','BOOLEAN',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','NOT_RECORDED_MQS',5,'N','Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','N',null,'Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','SHOT_QUAL_SAT',5,'N','Is RT Shot Quality Sat?','N','{
  "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["NDT_PROCEDURE"]
    },
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["EXPOSURE_SWE_DWE"]
    }
,
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["STATION_DISPOSITION"]
    }
,
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["FINAL_DISPOSITION"]
    }
,
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["DEFECT_CODE_1"]
    }
,
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["DEFECT_CODE_2"]
    }
,
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["DEFECT_CODE_3"]
    }	
,
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["DEFECT_CODE_4"]
    }	
	,
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["DEFECT_CODE_5"]
    }	
,
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["FINAL_PT_MT_REQ"]
    }		
  ]
}','Is RT Shot Quality Sat?','BOOLEAN',null,'SHOTQUAL_SAT','SIGN_PARTIAL_KICK',5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADB4','PROCEDURE',5,'Y','Procedure','N','{
"disableForCorrective": true
}','Procedure','DROPDOWN','LO15 (FOR MANUAL TORCH)','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP SCRIBE LINE INSP','LEADP1','STRUCTURAL_BOW',5,'Y','Amount of Structural Bow','N',null,'Amount of Structural Bow','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','ID_STAMP',5,'Y','ID Stamp','N','{
"allowNo": false
,
 "superUserOverride": true
}','ID Stamp','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','CPLT',5,'Y','CPLT','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','CPLT','TEXTFIELD',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','THICKNESS_ACCEPTABLE',5,'Y','Thickness Acceptable','N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
,
"allowNo": false
,
  "superUserOverride": false
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','MIN_THICKNESS',5,'Y','Min Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Min Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','FIT_GAP_PER_DRAWING',5,'Y','Fit Gap Per Drawing','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "specialRules": [
    {
      "secondaryIDNot": ["F4"],
      "action": "DISABLE"
    }
  ]
,
  "parentOQE": "GAP",
  "defaultValue": "NO"

}','Fit Gap Per Drawing','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','PRE_HEAT_1',5,'Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','PRE_HEAT_2',5,'N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','FRAME_COMP_LVL_CLOCK',5,'Y','Enter the following:
1) Groton
? Shop Joints: Circle SHOP, or Enter ?S,? ?X,? ?Shop? or actual shop designation (e.g., MS for Machine Shop, PS for Pipe Shop, 100 for Groton Machine Shop) to indicate joint is a shop joint.
? Ship Joints: Enter ?H? (or leave blank) to indicate joint is a ship joint and enter frame number, compartment, deck level and clock location
2) Quonset
? Shop Joints: Enter ?K? to indicate joint is a shop joint.
? Cylinder Joints: Enter ?C? (or leave blank) to indicate joint is a cylinder joint and enter frame number, compartment, deck level and clock location.
','N','{
  "parentOQE": "SHIP_SHOP",
  "defaultValue": ""
}      ','Frame, Comp, Deck Level, Clock Location','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','INTERPASS_1',5,'Y',null,'N',null,'Interpass 1','NUMBER',null,'INTEGER',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','5X_VT_PERF_MEMBER2',5,'Y',null,'N','{
  "parentOQE": "IS_THIS_REFIT",
  "defaultValue": "N/A"
}','Was 5XVT performed for member 2?','BOOLEAN','N/A, YES','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSE','MFR_DATE_QTR-L1',5,'N','Indicates the yearly quarter the L1 portion of the fitting (hose assembly) was manufactured.','N','{
"helperText": "Indicates the yearly quarter the L1 portion of the fitting (hose assembly) was manufactured."
}','MFR DATE QTR-L1','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','ACCESSIBLE_FOR_PT',5,'N','Perform PT in lieu of RT?','N','{
  "disableForCorrective": true
}
','Perform PT in lieu of RT?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','MFR_DATE_QTR-L1',5,'Y','Indicates the yearly quarter the L1 portion of the fitting (hose assembly) was manufactured.','N','{
"helperText": "Indicates the yearly quarter the L1 portion of the fitting (hose assembly) was manufactured."
}','MFR DATE QTR-L1','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADL3','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS NQI FA','LEADC4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADC4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS RTI','LEADC4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADC4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADC4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADF4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG RTI','LEADL6','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT KICK REWORK','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FVT KICK REWORK','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','ALLOWABLE_INDICATION_SAT',7,'Y','Allowable Indications Satisfactory?','N','{
 "attributeGroups": [

    {

      "values": ["NO"],

      "action": "ENABLE",

      "childOQES": ["DEPTH_OF_EXCAVATION_DISP_B","REPAIR_WELDING_REQ_DISP_B"]

    }

  ],
  "defaultValue": "NO"
}','Allowable Indications Satisfactory?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','MHZ',7,'Y','MHZ','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','Megahertz','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','LEAD_GRADE',7,'Y','Lead Grade','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["Other"]
    }
}','Lead Grade','DROPDOWN','GRADE D,
GRADE C,
OTHER','NONE',null,10);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','WEI_NUMBER',7,'N',null,'N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','INTERPASS_1',7,'Y',null,'N',null,'Interpass 1','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','INTERPASS_2',7,'N',null,'N',null,'Interpass 2','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','EXPOSURE_SWE_DWE',7,'Y','Exposure SWE DWE','N','{
  "parentOQE": "SHOT_QUAL_SAT"
,
  "defaultValue": ""
}','Exposure SWE DWE','DROPDOWN','SWE,DWE','NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','MFR_DATE_QTR-L2',7,'Y','Indicates the yearly quarter the L2 portion of the fitting (hose assembly) was manufactured.','N','{
"helperText": "Indicates the yearly quarter the L2 portion of the fitting (hose assembly) was manufactured."
}','MFR DATE QTR-L2','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','BAY_LEAD_CLEANLINESS',7,'Y','Is cleanliness of bay preservation, and lead surface (as applicable), acceptable? (Y/N)','N','{
"allowNo": false
,
"superUserOverride": true
}','Is cleanliness of bay preservation, and lead surface, acceptable?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','ACTUAL_DIMENSION',13,'N','Dim of Socket Ref Line','N','{
"helperText":"Actual Dimension of Socket Ref Line (if not equal to 1/2)"
}','Dim of Socket Ref Line','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','CONS_INS_COMPATIBLE',8,'N','If joint type is WB, ask if Consumable Insert is compatible','N',null,'Is Consumable Insert Compatible?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','AVAILABLE_POLY_DEPTH1',8,'Y','For one thickness, Enter Depth: ("_ inches")','N','{
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":5,
  "allowNegative": false
}','Enter Depth 1 (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','ID_STAMP',8,'Y','ID Stamp','N','{
"allowNo": false
,
 "superUserOverride": true
}','ID Stamp','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','PERCENT_UNBD',8,'Y','Percent UNBD','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "parentOQE": "VIS_UNBD",
  "defaultValue": "0"
}','Percent UNBD','NUMBER',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT BASE MATERIAL 5XVT','P2','NDT_TYPE',1,'Y','NDT Type','N','{
"disableForCorrective": true
}','Refit 5XVT NDT type','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',4);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','FILLERS_COLLECTION',12,'N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','PART_1_RMR_NUM',8,'N','Record RMR # (If Part 1 on Hold or Rejected)','N','{
"helperText": "If Part 1 on Hold or Rejected"
}','Part 1 RMR Number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','DEPTH_OF_EXCAVATION',8,'Y','Depth of Excavation ','N','{
  "parentOQE": "REMOVE_INDICATIONS",
  "defaultValue": ""
}','Depth of Excavation ','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','TRANSDUCER_SIZE',8,'Y','Transducer Size','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
,
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Transducer Size','NUMBER',null,'NONE',null,7);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','THICKNESS_ACCEPTABLE',8,'Y','Thickness Acceptable','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
,
"allowNo": false
,
 "superUserOverride": false

}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','WELDER_COUNT',8,'Y',null,'N',null,'Welder Count','NUMBER',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','INTERPASS_2',8,'N',null,'N',null,'Interpass 2','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT BASE MATERIAL 5XVT','P2','NDT_PROCEDURE',2,'Y','Record Root 5X VT done.  For P2 only available option is MDD-02281.','N','{
  "defaultValue": "MDD-02281"
}','Refit 5XVT NDT procedure','DISPLAY',null,'NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT BASE MATERIAL 5XVT','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','MFR_DATE_YR-L2',8,'Y','"MFR DATE YR-L2 Is a user input field limited to 2 characters for two digit year
Field Length = 2 Characters"
','N','{
"helperText": "Indicates the year the L2 portion of the fitting (hose assembly) was manufactured.  year=YY"
}','MFR DATE YR-L2','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','LABEL_PLATE_INSTALL-QTR',8,'N','Indicates the yearly quarter the label plate was installed.','N','{
"helperText": "Indicates the yearly quarter the label plate was installed."
,
  "parentOQE": "VENDOR_HOSE"
}','LABEL PLATE INSTALL-QTR','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','INSERT_MIC',15,'Y','When a consumable insert is used, enter the T/N number in the TACK row.
','N',null,'Con insert MIC number','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','LABEL_PLATE_INSTALL-YR',9,'N','Indicates the year the label plate was installed.
','N','{
"helperText": "Indicates the year the label plate was installed.  year=YY"
,
  "parentOQE": "VENDOR_HOSE"
}','LABEL PLATE INSTALL-YR','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','AVAILABLE_POLY_DEPTH2',9,'N','For two thicknesses only, Enter Depth: (T1="_ inches",T2="_ inches")','N','{
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":5,
  "allowNegative": false
}','Enter Depth 2 if applicable (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','SURFACE_VISUAL',9,'Y','Surface Visual','N','{
"allowNo": false
,
 "superUserOverride": true
}','Surface Visual','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','FLATNS',9,'Y','FLATNS','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','FLATNS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','NDT_USED',9,'Y','NDT Used','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
}','NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSE','MFR_DATE_YR-L2',8,'N','"MFR DATE YR-L2 Is a user input field limited to 2 characters for two digit year
Field Length = 2 Characters"
','N','{
"helperText": "Indicates the year the L2 portion of the fitting (hose assembly) was manufactured.  year=YY"
}','MFR DATE YR-L2','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','FINAL_DISPOSITION',8,'Y','Final Disposition','N','{
  "parentOQE": "SHOT_QUAL_SAT"
,
  "defaultValue": ""
}','Final Disposition','DROPDOWN','A, R, V, B','NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','PART_1_NOT_RECORDED_MQS',9,'N','(Part 1) Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','N',null,'Part 1 - Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT KICK REWORK','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT NDT','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FVT KICK REWORK','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT SHOOTER','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK 5XVT','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL PT MT INSP','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PT MT KICK REWORK','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FILE RT FILM PACKS','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT SHOOTER','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT LAYER INSPECTION','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT KICK REWORK','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','OVER_STEEL_OR_LEAD',1,'Y','Over Steel or Lead? (NA/STEEL/LEAD)','N','{
  "attributeGroups": [
    {
      "values": ["STEEL", "LEAD"],
      "action": "ENABLE",
      "childOQES": ["OVER_STEEL_OR_LEAD_BAY_IDS"]
    }
  ]
,
  "defaultValue":""
}','Over Steel or Lead?','DROPDOWN','N/A, STEEL, LEAD','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','WASHER_LAYER',1,'Y','Washer Layer? (Y/N)','N',null,'Washer Layer?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY CHECK','POLY','STOPLIGHT_REVIEW_SAT',1,'Y','Review installed poly layer(s) and verify work is SAT? (Y/N)','N',null,'Reviewed installed poly layer(s) and verified work is SAT?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','VERIFIED_DRAWING_MIN_THK',1,'Y','Verify drawing minimum shielding thickness (Y/N)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify drawing minimum shielding thickness','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCE','POLY','VERIFIED_HDPE_TOTAL_THK',1,'Y','Verify HDPE Total (inches)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify HDPE Total (inches)','BOOLEAN',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P1','KICK_DEPT_1',1,'Y','Kick Department One','N',null,'Kick Department One','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT LAYER INSPECTION','P1','NDT_TYPE',1,'Y','Enter NDT Type','N','{
  "attributeGroups": [
    {
      "values": ["PT", "MT", "5X"],
      "action": "ENABLE",
      "childOQES": ["NDT_PROCEDURE"]
    }
,
    {
      "values": ["PT", "MT", "5X"],
      "action": "DEFAULT",
      "childOQES": ["NDT_PROCEDURE"]
,
      "childDefault": ""
    }
  ]
}','NDT Type','DROPDOWN','MT, PT, 5X','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','NDT_PROCEDURE',1,'Y','Record NDT Procedure','N','{
    "commentReqs": {
        "type": "ENTRY"
    },
    "listItemsAdditionalData": [
        {
            "name":"MDD-01464"
,
            "ndtType":"VT",
            "pqsValidation":true,
            "qualid":"VTP"
        }
    ]
}','NDT Procedure','DROPDOWN_ENTRY','MDD-01464','NONE',null,30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','SHEET_FAB_VT_INSP_COLLECTION',1,'N','Parent Collection OQE For SHEET FAB VT INSP','N','{
  "collectionMembers": [
    "ID_STAMP_CORRECT",
    "SURFACE_VT_PASS",
    "THICKNESS",
    "THICKNESS_ACCEPTABLE",
    "LEAD_GRADE",
    "NDT_USED"
  ]
}','SHEET FAB VT INSP LAYER','COLLECTION',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADB4','BADGE_NUMBER1',1,'Y','Badge Number 1','N','{
"disableForCorrective": true
}','Badge Number 1','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADB4','REVIEWED_BY_NQC',1,'Y','Reviewed by NQC?','N','{
"allowNo": false
,
 "superUserOverride": true
}','Reviewed by NQC?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','NDT_USED',1,'Y','NDT Used','N','{
  "attributeGroups": [
    {
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["FULL_BOND"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["UT_MACHINE_NO"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["CPLT"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["TRANDUC_NO"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["MHZ"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["TRANSDUCER_SIZE"]
    }
  ]
}','NDT Used','DROPDOWN','UT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS TFA','LEADB4','TINNING',1,'Y','Tinning','N',null,'Tinning','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS RTI','LEADB4','JOINT_READY',1,'Y','Joint Ready For Inspection','N','{
"allowNo": false
,
 "superUserOverride": true
}','Joint Ready For Inspection','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS IV INSP','LEADB4','NDT_USED',1,'Y','NDT Used','N','{
  "attributeGroups": [
{
      "values": ["IV"],
      "action": "ENABLE",
      "childOQES": ["IPV_INSP_SAT"]
    }
  ]
}','NDT Used','DROPDOWN','IV','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','NDT_USED',1,'Y','NDT Used','N',null,'NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','NDT_USED',1,'Y','NDT Used','N','{
  "attributeGroups": [
    {
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["SIDE_BOND"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["ROOT_BOND"]
    },

{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["UT_MACHINE_NO"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["CPLT"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["TRANDUC_NO"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["MHZ"]
    },
{
      "values": ["UT"],
      "action": "ENABLE",
      "childOQES": ["TRANSDUCER_SIZE"]
    }
  ]
}','NDT Used','DROPDOWN','UT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P1','ROLL_ANGLE',1,'Y','Verify Roll Angle or NA','N',null,'Verify Roll Angle','BOOLEAN','N/A,SAT','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','TECH_SHEET',1,'Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','TECH_SHEET',1,'Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','WEI_NUMBER',1,'N','Welding Engineering Instruction, Block 29: Enter the applicable WEI number. Leave blank if there are no applicable WEIs.','N',null,'WEI Number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT KICK REWORK','P1','WELDING_REQUIRED',1,'Y','Welding Required Question','N','{
 "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["5XVT_EXCAVATION"]
    }
  ]
}','Is more welding required?','BOOLEAN',null,'WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','IS_THIS_REFIT',1,'Y','Confirm with the fitter that this is truly a Refit of existing material scenario.','N','{
  "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["NEW_MATERIAL_MEMBER1", "5X_VT_PERF_MEMBER1", "NEW_MATERIAL_MEMBER2", "5X_VT_PERF_MEMBER2" ]
    }
  ]
,
  "defaultValue":"NO"
}','Joint Previously Tacked or Welded?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','BUDDY_CHECK_REQUIRED',1,'Y','Buddy Check is a required oqe that dictates to the state transition table whether we go to Buddy Check Routing on sign','N','{
 "defaultValue": "YES"
}','Is Buddy Check required?','BOOLEAN',null,'BUDDY_CHECK_REQUIRED',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FVT KICK REWORK','P1','WELDING_REQUIRED',1,'Y','Welding Required Question','N',null,'Is more welding required?','BOOLEAN',null,'WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT SHOOTER','P1','NUM_STATIONS',1,'Y','Number of stations','N',null,'Number of stations','NUMBER',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','KICKREASON1',1,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','L1',1,'Y','"Free hose length (visible hose) of the first leg of a dogleg hose assembly or single leg hose assembly as installed.
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches"
','N','{
"helperText": "Overall length of the first leg of a 90'' dogleg or single leg hose assembly"
}','L1','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('GRADE A','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT LAYER 5XVT','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND RTI','LEADL3','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADL3','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS NQI FA','LEADC4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADC4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','LAYER_THICKNESS3',6,'N','For three thicknesses only, Enter Depth: (T1="_ inches",T2="_ inches",T3="_inches")','N','{
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":5,
  "allowNegative": false
}','Thickness 3','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','LAST_LAYER_CHAMFERED',6,'N','If "BACKING_BAR_INSTALLED" was N, Verify last layer was chamfered in way of unprotected corner welds (backing bar not required)','N','{
  "parentOQE": "BACKING_BAR_INSTALLED",
  "defaultValue": "N/A"
}','Verify last layer was chamfered in way of unprotected corner welds','BOOLEAN','N/A, YES, NO','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSE','MFR_DATE_YR-L1',6,'N','"MFR DATE YR-L1 Is a user input field limited to 2 characters for two digit year
Field Length = 2 Characters"
','N','{
"helperText": "Indicates the year the L1 portion of the fitting (hose assembly) was manufactured.  year=YY"
}','MFR DATE YR-L1','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','LEAD_GRADE',6,'Y',null,'N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["Other"]
    },
    "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
}','Lead Grade','DROPDOWN','GRADE D,
OTHER','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','MHZ',6,'Y','MHZ','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
,
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Megahertz','NUMBER',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','FIT',6,'Y','FIT','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','FIT','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','VIS_UNBD',6,'Y','Visual Unbond','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["UNBD_LGT", "PERCENT_UNBD"]
    }
  ]
,
  "defaultValue":"NO"
}','Visual Unbond','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','INTERPASS_2',10,'Y',null,'N',null,'Interpass part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','INTERPASS_2',7,'Y',null,'N',null,'Interpass part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P2','NDT_PROCEDURE',2,'Y','Record NDT Procedure.  For P2 only available option is MDD-01464.','N','{
  "defaultValue": "MDD-01464"
}','Final VT NDT procedure','DISPLAY',null,'NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','WELD_MANUAL_REV',2,'Y','Weld manual revision','N',null,'Weld manual revision','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','NDT_USED',6,'Y','NDT Used When Exclusion Inspection Exists','N','{
  "attributeGroups": [
    {
      "values": ["IV"],
      "action": "ENABLE",
      "childOQES": ["IPV_INSP_SAT"]
    }
  ]
}','NDT Used','DROPDOWN','VT,IV','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','SURFACE_VISUAL',6,'Y','Surface Visual','N','{
"allowNo": false
,
 "superUserOverride": true
}','Surface Visual','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','TRANDUC_NO',6,'Y','Tranduc No','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','Tranduc No','TEXTFIELD',null,'NONE',null,9);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','MAX_THICKNESS',6,'Y','Max Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Max Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','PRE_HEAT_2',6,'N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','INTERPASS_1',6,'Y',null,'N',null,'Interpass 1','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','INTERPASS_2',6,'N',null,'N',null,'Interpass 2','NUMBER',null,'INTEGER',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','ACTUAL_DIMENSION',6,'N','On Paper Card this is normally entered in the comments section.  

When the reference line on the fitting of a refit joint is other than a 1/2? from the socket face, enter the actual dimension.

When valves are received with the internals removed, enter ?internals removed.? The purpose of this notation is to inform the welders that controlled heat input welding may be required if the valve internals have NOT been removed. Validation of this entry (or lack of entry) by QA Records is not required.

For Inconel 625 pipe-to-fitting joints that have been counterbored and require radiography, measure each counterbored item and enter the minimum measured thickness. Vibroetch the minimum measured thickness on the pipe or fitting that was counterbored.
NOTE For HII-NNS tie-in weld joints, see Policy section 2.R.','N',null,'Actual Dimension of Socket Ref Line (if not equal to 1/2)','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','MFR_DATE_YR-L1',6,'Y','"MFR DATE YR-L1 Is a user input field limited to 2 characters for two digit year
Field Length = 2 Characters"
','N','{
"helperText": "Indicates the year the L1 portion of the fitting (hose assembly) was manufactured.  year=YY"
}','MFR DATE YR-L1','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','INTERPASS_2',7,'Y',null,'N',null,'Interpass part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','PART_1_MIC',7,'Y','Record Part 1 MIC #','N',null,'Part 1 MIC Number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','LAST_LAYER',7,'Y','Is this the last layer? (Y/N)','N',null,'Is this the last layer?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','CANNING_PLATE_LOCATION_SAT',7,'Y','Verify canning plate (can cover) location SAT for plate location to poly gap (NA/YES/NO)','N','{
  "allowNo": false
,
"superUserOverride": false
}','Verify canning plate location SAT for plate location to poly gap','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSE','MFR_DATE_QTR-L2',7,'N','Indicates the yearly quarter the L2 portion of the fitting (hose assembly) was manufactured.','N','{
"helperText": "Indicates the yearly quarter the L2 portion of the fitting (hose assembly) was manufactured."
}','MFR DATE QTR-L2','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','NDT_USED',7,'Y','NDT Used','N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
}','NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','TRANSDUCER_SIZE',7,'Y','Transducer Size','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
,
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Transducer Size','NUMBER',null,'NONE',null,7);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','THICKNESS',7,'Y','Thickness','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
,
  "allowZero": false,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','UNBD_LGT',7,'Y','UNBD LGT','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "parentOQE": "VIS_UNBD",
  "defaultValue": "0.000"
}','UNBD LGT','NUMBER',null,'NONE','DECIMAL',7);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','IPV_INSP_SAT',7,'Y','In Process Visual Insp Sat ','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": "NO"

,
"allowNo": false
,
 "superUserOverride": true
}','In Process Visual Insp Sat ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','WEI_NUMBER',3,'N',null,'N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL PT MT INSP','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PT MT KICK REWORK','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FILE RT FILM PACKS','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADC4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADF4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG RTI','LEADL6','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADL6','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADB4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS TFA','LEADB4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS RTI','LEADB4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','MRD_REV',3,'Y','MRD revision','N',null,'MRD revision','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS IV INSP','LEADB4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADB4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP IV INSP','LEADP1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','INSERT_MIC',1,'Y','When a consumable insert is used, enter the T/N number in the TACK row.
','N',null,'MIC Number','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT KICK REWORK','P1','WELDING_REQUIRED_EXC',1,'Y','Welding Required After Excavation Question','N',null,'Is additional welding required after excavation?','BOOLEAN',null,'WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT NDT','P1','NDT_TYPE',1,'Y','Enter NDT Type','N','{
    "conditions": [
        {
            "condition": "RootNDT_NDTType_Opto",
            "type": "REPLACE",
            "values": ["PT"]
        }
    ],
  "attributeGroups": [
    {
      "values": ["PT", "MT", "5X"],
      "action": "ENABLE",
      "childOQES": ["NDT_PROCEDURE"]
    }
,
    {
      "values": ["PT", "MT", "5X"],
      "action": "DEFAULT",
      "childOQES": ["NDT_PROCEDURE"]
,
      "childDefault": ""
    }
  ]
}','NDT Type','DROPDOWN','MT, PT, 5X, N/A','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL PT MT INSP','P1','NDT_TYPE',1,'Y','Enter NDT Type','N','{
  "attributeGroups": [
    {
      "values": ["PT", "MT", "5X"],
      "action": "ENABLE",
      "childOQES": ["NDT_PROCEDURE"]
    }
,
    {
      "values": ["PT", "MT", "5X"],
      "action": "DEFAULT",
      "childOQES": ["NDT_PROCEDURE"]
,
      "childDefault": ""
    }
  ]
}','NDT Type','DROPDOWN','MT, PT, 5X','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','WELDING_ENGINEERING_REQUIRED',1,'Y','Is Welding Engineering Input Required?','N',null,'Is Welding Engineering Input Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PT MT KICK REWORK','P1','WELDING_REQUIRED',1,'Y','Welding Required Question','N','{

 "attributeGroups": [

    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["DEPTH_OF_EXCAVATION"]
    }
  ]
,
  "defaultValue": "NO"

}','Is more welding required?','BOOLEAN',null,'WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FILE RT FILM PACKS','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK 5XVT','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P2','IS_THIS_REFIT',1,'Y','Confirm with the fitter that this is truly a Refit of existing material scenario.','N','{
  "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["NEW_MATERIAL_MEMBER1","NEW_MATERIAL_MEMBER2"]
    }
  ]
,
  "defaultValue":"NO"
}','Joint previously tacked or welded?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB RTI','LEADF1','NUMBER_OF_LAYERS',1,'Y','Number of Layers','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Number of Layers','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADF1','VERIFY_LEAD_INSTALL',1,'Y',null,'N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify Lead Panel Installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP SCRIBE LINE INSP','LEADP1','VERIFY_SCRIBE_LINE',1,'Y','Verify Scribe Line','N','{
"allowNo": false
,
 "superUserOverride": true
}','Verify Scribe Line','BOOLEAN','N/A,YES,NO','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADP1','BADGE_NUMBER1',1,'Y','Badge Number 1','N','{
"disableForCorrective": true
}','Badge Number 1','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP TRADE RTI','LEADP1','VERIFY_PIP_RTI',1,'Y','Verify PIP Lead Ready To Inspect','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify PIP Lead Ready To Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','NDT_USED',1,'Y','NDT Used','N',null,'NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','TECH_SHEET_REV',1,'N','Technique sheet revision','N','{
"helperText":"Enter technique sheet revision if a previous revision was used"
}','Technique sheet revision','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','TECH_SHEET_REV',1,'N','Technique sheet revision','N','{
"helperText":"Enter technique sheet revision if a previous revision was used"
}','Technique sheet revision','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP IV INSP','LEADP1','NDT_USED',1,'Y','NDT Used','N','{
  "attributeGroups": [
{
      "values": ["IV"],
      "action": "ENABLE",
      "childOQES": ["IPV_INSP_SAT"]
    }
  ]
}','NDT Used','DROPDOWN','IV','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND RTI','LEADL3','SHIM_INSTALLED',1,'Y','Shim Installed','N',null,'Shim Installed','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADL3','VERIFY_LEAD_PAN_INSTALL',1,'Y','Verify Lead Panel Installation','N','{
"allowNo": false
,
 "superUserOverride": true
}','Verify Lead Panel Installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','SHT_LAND_VT_COLLECTION',1,'N','Parent Collection OQE For SHT LAND VT INSP','N','{
  "collectionMembers": [
    "ID_STM",
    "IN_STM",
    "SF_VIS",
    "ST_PRS",
    "FIT",
    "THICKNESS",
    "THICKNESS_ACCEPTABLE",
    "FLATNS",
    "NDT_USED",
    "INSP_OF_SHIM",
    "LEAD_GRADE"
  ]
}','COLLECTION FOR SHT LAND VT INSP','COLLECTION',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADC4','BADGE_NUMBER1',1,'Y','Badge Number 1','N','{
"disableForCorrective": true
}','Badge Number 1','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS NQI FA','LEADC4','CLNS',1,'Y','CLNS','N',null,'CLNS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS RTI','LEADC4','READY_TO_INSPECT',1,'Y','Ready To Inspect','N','{
"allowNo": false
,
 "superUserOverride": true
}','Ready To Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADC4','SRF_VIS',1,'Y','SRF Vis','N',null,'SRF Vis','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADC4','VERIFY_LEAD_CAULK_INSTALL',1,'Y','Verify Lead Caulk Joint Installation','N','{
"allowNo": false
,
 "superUserOverride": true
}','Verify Lead Caulk Joint Installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','SRF_VIS',1,'Y','SRF Vis','N',null,'SRF Vis','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADF4','VERIFY_LEAD_FIT_INSTALL',1,'Y','Verify Lead Fit Joint Installation','N','{
"allowNo": false
,
 "superUserOverride": true
}','Verify Lead Fit Joint Installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG RTI','LEADL6','READY_TO_INSPECT',1,'Y','Ready to Inspect','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Ready to Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADL6','REVIEWED_NQC',1,'Y','Reviewed by NQC?','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Reviewed by NQC?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','FINAL_DMG_VT_COLLECTION',1,'N','Parent Collection OQE For FINAL DMG VT INSP','N','{
  "collectionMembers": [
    "R/B",
    "GAP",
    "FIT_GAP",
    "FIT_GAP_PER_DRAWING",
    "VIS_UNBD",
    "UNBD_LGT",
    "PERCENT_UNBD",
    "NDT_USED",
    "FINAL_INSP_DMG"
  ]
,
  "collectionType":"JOINTS"
}','COLLECTION FOR FINAL DMG VT INSP','COLLECTION',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSE','L1',1,'N','"Free hose length (visible hose) of the first leg of a dogleg hose assembly or single leg hose assembly as installed.
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches"
','N','{
"helperText": "Overall length of the first leg of a 90'' dogleg or single leg hose assembly"
}','L1','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT LAYER 5XVT','P2','NDT_PROCEDURE',2,'Y','Record Root 5X VT done.  For P2 only available option is MDD-02281.','N','{
  "defaultValue": "MDD-02281"
}','Root 5XVT NDT procedure','DISPLAY',null,'NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P2','ROLL_ANGLE',1,'Y','Verify Roll Angle or NA','N',null,'Verify roll angle','BOOLEAN','N/A,SAT','NONE',null,25);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','VENDOR_HOSE',1,'Y','Indicates if the flexible hose assembly is supplied by a vendor

','N','{
"helperText": "Indicates if the flexible hose assembly is supplied by a vendor"
,
  "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["FL1","FL2","MFR_DATE_QTR-L1","MFR_DATE_YR-L1","MFR_DATE_QTR-L2","MFR_DATE_YR-L2","LABEL_PLATE_INSTALL-QTR","LABEL_PLATE_INSTALL-YR"]
    }
  ]

,
"defaultValue": "N/A"
}','VENDOR HOSE','DROPDOWN','N/A,YES','NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT LAYER INSPECTION','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT KICK REWORK','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','TECH_SHEET_REV',1,'N','Technique sheet revision','N','{
"helperText":"Enter technique sheet revision if a previous revision was used"
}','Technique sheet revision','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','FLEXHOSE','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCE','POLY','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADF1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP SCRIBE LINE INSP','LEADP1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADP1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP TRADE RTI','LEADP1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','BACKING_BAR_INSTALLED',3,'N','If type is "SHEET", Verify backing bar is installed','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["LAST_LAYER_CHAMFERED"]
    }
  ]
,
  "defaultValue":"NO"
}','Verify backing bar is installed','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','SURFACE_VT_PASS',3,'Y',null,'N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
,
"allowNo": false
,
 "superUserOverride": true
}','Surface VT Passed','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADP1','BADGE_NUMBER3',3,'N','Badge Number 3','N','{
"disableForCorrective": true
}','Badge Number 3','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','THICKNESS',3,'Y','Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','UT_MACHINE_NO',3,'Y','UT Machine No','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','UT Machine No','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','IN_STM',3,'Y','IN STM','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','IN STM','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADC4','BADGE_NUMBER3',3,'N','Badge Number 3','N','{
"disableForCorrective": true
}','Badge Number 3','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS NQI FA','LEADC4','DIMS',3,'Y','DIMS','N',null,'DIMS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADC4','THICKNESS',3,'Y','Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','THICKNESS',3,'Y','Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','GAP',3,'Y','< .03 Gap','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "specialRules": [
    {
      "secondaryIDNot": ["C4"],
      "action": "DISABLE"
    }
  ]
,
  "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["FIT_GAP_PER_DRAWING"]
    }
  ]
,
  "defaultValue":"NO"

}','< .03 Gap','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P2','VALVE_FLOW',3,'Y','Verify Valve Flow or NA','N',null,'Verify valve flow','BOOLEAN','N/A,SAT','NONE',null,25);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','WEI_NUMBER',3,'N','WEI Number','N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','PRE_HEAT_1',7,'Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','PRE_HEAT_1',4,'Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','FRAME',4,'Y','Frame','N','{
  "parentOQE": "SHIP_SHOP",
  "defaultValue": ""
}','Frame','TEXTFIELD',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','MULTI_PANEL_BAY',3,'Y','Part of a Multi Panel Bay? (Y/N)','N','{
  "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["MULTI_PANEL_BAY_IDS"]
    }
  ]
,
  "defaultValue":"NO"
}','Part of a Multi Panel Bay?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','POLY_TYPE',3,'N','Type (HDPE/V/BEAD)','N','{
  "parentOQE": "POLY_KIND",
  "defaultValue": ""
,
  "helperText":"Auto-populated based on ''Kind'' selection"
}','Type','DISPLAY','HDPE,V,BEAD','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCE','POLY','VERIFIED_TOTAL_SHIELD_THK',3,'Y','Verify Total Shielding Installed (inches)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify Total Shielding Installed (inches)','BOOLEAN',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','RMR_NUM',4,'N','Record RMR # (If Part is on Hold or Rejected)','N','{
"helperText": "If Part on Hold or Rejected"
}','RMR Number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','TECH_SHEET_USED',2,'Y',null,'N',null,'Technique sheet used','DROPDOWN',null,'NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADB4','POSITION',4,'Y','Position','N','{
"disableForCorrective": true
}','Position','DROPDOWN','FLAT, VERTICAL, HORIZONTAL, OVERHEAD','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS TFA','LEADB4','TRADE_ACCEPT',4,'Y','Trade Accept','N',null,'Trade Accept','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP SCRIBE LINE INSP','LEADP1','WIDTH_OF_PANEL',4,'Y','Width of the Panel','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Width of the Panel','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','UT_MACHINE_NO',4,'Y','UT Machine No','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','UT Machine No','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','THICKNESS_ACCEPTABLE',4,'Y','Thickness Acceptable','N','{
"allowNo": false
,
 "superUserOverride": false
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','THICKNESS_ACCEPTABLE',4,'Y','Thickness Acceptable','N','{
"allowNo": false
,
 "superUserOverride": false
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADC4','THICKNESS_ACCEPTABLE',4,'Y','Thickness Acceptable','N','{
"allowNo": false
,
 "superUserOverride": false
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','THICKNESS_ACCEPTABLE',4,'Y','Thickness Acceptable','N','{
"allowNo": false
,
 "superUserOverride": true
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','NEW_MATERIAL_MEMBER2',4,'Y',null,'N','{
  "parentOQE": "IS_THIS_REFIT",
  "defaultValue": "N/A"
}','Is this new material for member 2?','BOOLEAN','N/A, YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','PRE_HEAT_1',4,'Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','PRE_HEAT_2',4,'N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','NUMBER',null,'INTEGER',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','SHIP_SHOP',4,'Y','Select SHIP JOINT or SHOP JOINT.  If ship then frame, comp, lvl, clock oqe is required.','N','{
  "attributeGroups": [
    {
      "values": ["SHIP JOINT"],
      "action": "ENABLE",
      "childOQES": ["FRAME_COMP_LVL_CLOCK"]
    }
  ]
,
  "defaultValue":""
}','Ship or Shop Weld','DROPDOWN','SHIP JOINT, SHOP JOINT','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSE','FL2',4,'N','Overall length of the first leg of a 90'' dogleg or single leg hose assembly
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches','N','{
"helperText": "Free hose length (visible hose) of the second leg of a dogleg hose assembly as installed.  (Note: This is only populated if there is a second leg of the Flex hose)"
}','FL2','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','CRYOGENIC_MATERIAL',4,'Y','Cryogenic Material?','N',null,'Cryogenic Material?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','RT_DEGREE',4,'Y','RT Degree','N',null,'RT Degree','DROPDOWN','60, 100, 360','NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','FL2',4,'Y','Overall length of the first leg of a 90'' dogleg or single leg hose assembly
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches','N','{
"helperText": "Free hose length (visible hose) of the second leg of a dogleg hose assembly as installed.  (Note: This is only populated if there is a second leg of the Flex hose)"
}','FL2','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P2','NDT_TYPE',1,'Y','Record NDT Type','N','{
"disableForCorrective": true
}','Final VT NDT type','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','GRADE_A',1,'Y','Grade A is a required oqe that dictates to the state transition table whether we go to GRADE A Routing or Pre-Tack-Inspection Routing on sign.','N','{
"disableForCorrective": true
}','Is Grade A final closure required?','BOOLEAN',null,'GRADE_A_TRUE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P1','KICK_DEPT_2',2,'Y','Kick Department Two','N',null,'Kick Department Two','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL PT MT INSP','P1','NDT_PROCEDURE',2,'Y','Record NDT Procedure','N','{
    "commentReqs": {
        "type": "ENTRY"
    },
    "listItemsAdditionalData": [
        {
            "name":"SSP 03.25-01",
            "ndtType":"MT",
            "pqsValidation":true,
            "qualid":"MT-Y"
        },
        {
            "name":"MDD-02763",
            "ndtType":"PT",
            "pqsValidation":true,
            "qualid":"PTNN"
        },
        {
            "name":"MDD-02281",
            "ndtType":"5X",
            "pqsValidation":false
        }
    ]
,
    "conditions": [
         {
             "type": "FILTER",
             "condition": "All_NDTProcedure_HasNDTType",
             "filter": "All_NDTProcedure_FilterByNDTType"
        }
    ]
,
    "parentOQE": "NDT_TYPE"
,
    "defaultValue": ""
}','NDT Procedure','DROPDOWN_ENTRY','SSP 03.25-01, MDD-02763, MDD-02281','NONE',null,30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADB4','BADGE_NUMBER2',2,'N','Badge Number 2','N','{
"disableForCorrective": true
}','Badge Number 2','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS TFA','LEADB4','CLNS',2,'Y','Cleanliness','N',null,'Cleanliness','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS IV INSP','LEADB4','IPV_INSP_SAT',2,'Y','In Process Visual Insp Sat','N','{
  "parentOQE": "NDT_USED"
,
"defaultValue": "NO"

,
"allowNo": false
,
 "superUserOverride": true
}','In Process Visual Insp Sat ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','PIP_GAP_ACCEPTABLE',2,'Y','PIP Gap Acceptable','N','{
"allowNo": false
,
 "superUserOverride": true
}','PIP Gap Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','SIDE_BOND',2,'Y','Side Bond','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": "NO"
}','Side Bond','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P1','LINEAR_POSITION',2,'Y','Verify Linear Position or NA','N',null,'Verify Linear Position','BOOLEAN','N/A,SAT','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','NEW_MATERIAL_MEMBER1',2,'Y',null,'N','{
  "parentOQE": "IS_THIS_REFIT",
  "defaultValue": "N/A"
}','Is this new material for member 1?','BOOLEAN','N/A, YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','TECH_SHEET',2,'Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','TECH_SHEET_REV',2,'Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','TECH_SHEET_REV',2,'Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT KICK REWORK','P1','5XVT_EXCAVATION',2,'Y','5X VT Excavation Question','N','{
  "parentOQE": "WELDING_REQUIRED",
  "defaultValue": "NO"
}','If more welding required, has 5XVT of excavation been performed?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','ACTUAL_WALL_THICK',2,'Y','WALL DMT, Block 8: Enter the design material thickness, such as 00.120. When the drawing requires that material thickness be measured at fitup (e.g., joint is fitting to fitting), enter 00.000.','N',null,'Actual Wall Thickness','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSE','L2',2,'N','"Free hose length (visible hose) of the first leg of a dogleg hose assembly or single leg hose assembly as installed.
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches"
','N','{
"helperText": "Overall length of the second leg of a 90'' dogleg hose assembly.  (Note: This is only populated if there is a second leg of the Flex hose)"
}','L2','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','KICKREASON2',2,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','L2',2,'Y','"Free hose length (visible hose) of the first leg of a dogleg hose assembly or single leg hose assembly as installed.
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches"
','N','{
"helperText": "Overall length of the second leg of a 90'' dogleg hose assembly.  (Note: This is only populated if there is a second leg of the Flex hose)"
}','L2','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','INSERT_MATERIAL_TYPE',2,'Y','When a consumable insert is used, enter the material type in the TACK row.','N',null,'Material Type','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','ID_OK',2,'Y','ID OK indicates 100% Visible.  If NOT VISIBLE then a percentage between 1-99 must be entered.','N',null,'Final Weld','DROPDOWN','ID OK, NOT VIS PARTIAL, NOT VIS','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT LAYER INSPECTION','P1','NDT_PROCEDURE',2,'Y','Record NDT Procedure.  ','N','{
    "commentReqs": {
        "type": "ENTRY"
    },
    "listItemsAdditionalData": [
        {
            "name":"SSP 03.25-01",
            "ndtType":"MT",
            "pqsValidation":true,
            "qualid":"MT-Y"
        },
        {
            "name":"MDD-02763",
            "ndtType":"PT",
            "pqsValidation":true,
            "qualid":"PTNN"
        },
        {
            "name":"MDD-02281",
            "ndtType":"5X",
            "pqsValidation":false
        }
    ]
,
    "conditions": [
         {
             "type": "FILTER",
             "condition": "All_NDTProcedure_HasNDTType",
             "filter": "All_NDTProcedure_FilterByNDTType"
        }
    ],
    "parentOQE": "NDT_TYPE"
,
    "defaultValue": ""
}','NDT Procedure','DROPDOWN_ENTRY','SSP 03.25-01, MDD-02763, MDD-02281','NONE',null,30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','PART_2_NOT_RECORDED_MQS',12,'N','(Part 2) Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','N',null,'Part 2 - Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','DEFECT_CODE_4',12,'N','Defect Code 4','N','{
  "parentOQE": "SHOT_QUAL_SAT"
,
  "defaultValue": ""
}','Defect Code 4','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','LABEL_PLATE_INSTALL-QTR',13,'Y','Indicates the yearly quarter the label plate was installed.','N','{
"helperText": "Indicates the yearly quarter the label plate was installed."
}','LABEL PLATE INSTALL-QTR','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','INTERNALS_REMOVED',13,'N','Were Internals Removed?','N',null,'Were Internals Removed?','BOOLEAN','N/A, YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','DEFECT_CODE_5',13,'N','Defect Code 5','N','{
  "parentOQE": "SHOT_QUAL_SAT"
,
  "defaultValue": ""
}','Defect Code 5','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','FINAL_LAYER',13,'Y','Is this the Final Weld Layer?','N','{
"disableForCorrective": true
}','Is this the final weld layer?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','RT_STATIONS_COLLECTION',14,'N','Parent Collection OQE For Stations','N','{
  "collectionMembers": [
    "STATION_NAME",
    "STATION_DISP"
  ]
,
  "collectionType":"Station"
}',' ','COLLECTION',null,'NONE','SIGN_PARTIAL_KICK',5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','LABEL_PLATE_INSTALL-YR',14,'Y','Indicates the year the label plate was installed.
','N','{
"helperText": "Indicates the year the label plate was installed.  year=YY"
}','LABEL PLATE INSTALL-YR','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','STATION_NAME',15,'Y','Station Name','N','{
  "collectionParent": "RT_STATIONS_COLLECTION"
}','Station Name','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','HYDRO_PRESSURE',15,'Y','Is the pressure (P.S.I) at which the hydro test was performed','N','{
"helperText": "Is the pressure (P.S.I) at which the hydro test was performed"
}','HYDRO PRESSURE','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','FINAL_LAYER',15,'Y','Is this the Final Weld Layer?','N','{

  "attributeGroups": [

    {

      "values": ["NO"],

      "action": "ENABLE",

      "childOQES": ["INT_INSPECTION"]

    }

  ]
,
  "defaultValue": "NO"

}','Is this the Final Weld Layer?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','GAUGE1',16,'Y','This field Is used to identify the primary gauge used when the Hydro Test was performed. ','N','{
"helperText": "This field Is used to identify the primary gauge used when the Hydro Test was performed."
}','GAUGE 1','TEXTFIELD',null,'NONE','1',10);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','INT_INSPECTION',16,'Y','Is an Intermediate Inspection Required?','N','{

  "parentOQE": "FINAL_LAYER"
,
  "defaultValue": "NO"

}','Is an Intermediate Inspection Required?','BOOLEAN',null,'INSPECTION_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','STATION_DISP',16,'Y','Station Disposition','N','{
  "collectionParent": "RT_STATIONS_COLLECTION"
}','Station Disposition','DROPDOWN','A, R','NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','G1_DUE_DATE',17,'Y','The month, day, and year that the primary gauge is due for calibration.  e.g. 9/2/2025','N','{
"helperText": "The month, day, and year that the primary gauge is due for calibration.  e.g. 9/2/2025"
}','G1 DUE DATE','TEXTFIELD',null,'NONE','1',10);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','GAUGE2',18,'Y','This field Is used to identify the secondary gauge used when the Hydro Test was performed. ','N','{
"helperText": "This field Is used to identify the secondary gauge used when the Hydro Test was performed. "
}','GAUGE 2','TEXTFIELD',null,'NONE','1',10);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','G2_DUE_DATE',19,'Y','The month, day, and year that the secondary gauge is due for calibration.  e.g. 9/2/2025','N','{
"helperText": "The month, day, and year that the secondary gauge is due for calibration.  e.g. 9/2/2025"
}','G2 DUE DATE','TEXTFIELD',null,'NONE','1',10);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('GRADE A','P2','FINAL_CLOSURE_SAT',1,'Y','Is Grade A final closure satisfactory?','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Is Grade A final closure satisfactory?','BOOLEAN',null,'NONE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','REDUCED_PRESSURE_NOTE',20,'Y','Indicates if Pressure Note 12 or 19 is applicable. ','N','{
"helperText": "Indicates if Pressure Note 12 or 19 is applicable. "
}','REDUCED PRESSURE NOTE','DROPDOWN','NOTE 12,NOTE 19, NO','NONE','1',20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS IV INSP','LEADB4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADB4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP IV INSP','LEADP1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS TFA','LEADB4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS RTI','LEADB4','KICKREASON1',101,'N','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','KICKREASON2',102,'N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT NDT','P1','KICKREASON2',102,'N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','FILLERS_COLLECTION',12,'N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADB4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP IV INSP','LEADP1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT NDT','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT KICK REWORK','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW1','P1','KICKREASON4',104,'N','Kick Reason Three','N',null,'Kick Dept 1','TEXTFIELD','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','BUDDY_CHECK_REQUIRED',1,'Y','Buddy Check is a required oqe that dictates to the state transition table whether we go to Buddy Check Routing on sign','N','{
"disableForCorrective": true
}','Is Buddy Check required?','BOOLEAN',null,'BUDDY_CHECK_REQUIRED',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','COMPARTMENT',5,'Y','Compartment','N','{
  "parentOQE": "SHIP_SHOP",
  "defaultValue": ""
}','Compartment','TEXTFIELD',null,'NONE',null,30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','DECK_LEVEL',6,'Y','Deck Level','N','{
  "parentOQE": "SHIP_SHOP",
  "defaultValue": ""
}','Deck Level','TEXTFIELD',null,'NONE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','CLOCK_LOCATION',7,'Y','Clock Location','N','{
  "parentOQE": "SHIP_SHOP",
  "defaultValue": ""
}','Clock location','TEXTFIELD',null,'NONE',null,2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','FIT_UP_PIPE_LOC',8,'Y','Fit-up pipe detail location','N','{
  "parentOQE": "SHIP_SHOP",
  "defaultValue": ""
}','Fit-up pipe detail location','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','PART_1_MQS',9,'N','Part 1 MQS ID/MIC','N','{
"helperText":"Part 1 MQS ID/MIC/material traceability number"
}','Part 1 MQS ID/MIC','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','PART_2_MQS',11,'N','Part 2 MQS ID/MIC','N','{
"helperText":"Part 2 MQS ID/MIC/material traceability number"
}','Part 2 MQS ID/MIC','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','NO_MQS_PART_1',10,'Y','Material has an MQS ID?','N',null,'Material has an MQS ID?','BOOLEAN',null,'NONE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','NO_MQS_PART_2',12,'Y','Material has an MQS ID?','N',null,'Material has an MQS ID?','BOOLEAN',null,'NONE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','VALVE_INTERNALS_REMOVED',14,'N','Valve internals removed?','N','{
"defaultValue": "N/A"
}','Valve internals removed?','BOOLEAN','N/A, YES, NO','NONE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','T_DIMENSION',19,'Y','Measured ''T'' dimension of the thinnest pipe wall','N','{
"helperText":"Measured T dimension of the thinnest pipe wall"
}','Measured T dim','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','TECH_SHEET_USED',2,'Y',null,'N',null,'Technique Sheet Used','DROPDOWN',null,'NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','PRE_HEAT_1',4,'Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','WELD_PROCESS',10,'Y',null,'N','{
  "attributeGroups": [
    {
      "values": ["SAW A","SAW M"],
      "action": "ENABLE",
      "childOQES": ["FLUX_LOT"]
    }
],
  "defaultValue":"",
  "disableForCorrective": true
}','Weld process','DROPDOWN','GTA,GTA A,GTA M,GTAHSM,GTAHWA,GTAP A,SAW A,SAW M,SMA','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','FLUX_LOT',11,'Y',null,'N','{
  "parentOQE": "WELD_PROCESS",
  "defaultValue": "",
  "disableForCorrective": true
}','Flux lot','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','WELD_PROCESS',13,'Y',null,'N','{
  "attributeGroups": [
    {
      "values": ["SAW A","SAW M"],
      "action": "ENABLE",
      "childOQES": ["FLUX_LOT"]
    }
],
  "defaultValue":""
}','Weld process','DROPDOWN','GTA,GTA A,GTA M,GTAHSM,GTAHWA,GTAP A,SAW A,SAW M,SMA','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','FLUX_LOT',14,'Y',null,'N','{
  "parentOQE": "WELD_PROCESS",
  "defaultValue": ""
}','Flux lot','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','WEI_NUMBER',6,'N','WEI Number','N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','TECH_SHEET_USED',5,'Y',null,'N',null,'Technique sheet used','DROPDOWN',null,'NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','FLUX_LOT',11,'Y',null,'N','{
  "parentOQE": "WELD_PROCESS",
  "defaultValue": ""
}','Flux lot','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','WELD_PROCESS',10,'Y',null,'N','{
  "attributeGroups": [
    {
      "values": ["SAW A","SAW M"],
      "action": "ENABLE",
      "childOQES": ["FLUX_LOT"]
    }
],
  "defaultValue":""
}','Weld process','DROPDOWN','GTA,GTA A,GTA M,GTAHSM,GTAHWA,GTAP A,SAW A,SAW M,SMA','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT LAYER 5XVT','P2','NDT_TYPE',1,'Y','NDT Type','N','{
"disableForCorrective": true
}','Root 5XVT NDT type','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',4);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICKREASON2',105,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICKREASON3',109,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','WORK_PERFORMED_DATE',113,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','IS_RECORD_SAT',1,'Y','Is record satisfactory?','N',null,'Is record satisfactory?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_1_KR1',102,'Y','Kick Department One for Kick Reason One','N',null,'Kick Department 1','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_2_KR1',103,'N','Kick Department Two for Kick Reason One','N',null,'Kick Department 2','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_3_KR1',104,'N','Kick Department Three for Kick Reason One','N',null,'Kick Department 3','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_1_KR2',106,'N','Kick Department One for Kick Reason Two','N',null,'Kick Department 1','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_2_KR2',107,'N','Kick Department Two for Kick Reason Two','N',null,'Kick Department 2','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_3_KR2',108,'N','Kick Department Three for Kick Reason Two','N',null,'Kick Department 3','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_1_KR3',110,'N','Kick Department One for Kick Reason Three','N',null,'Kick Department 1','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_2_KR3',111,'N','Kick Department Two for Kick Reason Three','N',null,'Kick Department 2','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P2','KICK_DEPT_3_KR3',112,'N','Kick Department Three for Kick Reason Three','N',null,'Kick Department 3','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','TECH_SHEET_REV',4,'N','Technique sheet revision','N','{
"helperText":"Enter technique sheet revision if a previous revision was used"
}','Technique sheet revision','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','BASE_MAT_INDICATION_NOT_FOUND',5,'Y','Base Material Indications Not Found? ','N','{

 "attributeGroups": [

    {

      "values": ["YES"],

      "action": "ENABLE",

      "childOQES": ["BASE_MAT_INDICATION_WZ"]

    }

  ]
,
  "defaultValue": "NO"
}','Base Material Indications Not Found? ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT NDT','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT LAYER INSPECTION','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','MFR_DATE_QTR-L2',5,'N','Indicates the yearly quarter the L2 portion of the fitting (hose assembly) was manufactured.','N','{
"helperText": "Indicates the yearly quarter the L2 portion of the fitting (hose assembly) was manufactured."
,
  "parentOQE": "VENDOR_HOSE"
}','MFR DATE QTR-L2','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','LAYER_THICKNESS2',5,'N','For two thicknesses only, Enter Depth: (T1="_ inches",T2="_ inches")','N','{
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":5,
  "allowNegative": false
}','Thickness 2','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','PANEL_SURVEILLANCE_PERFORMED',5,'N','If type is "BEAD", Verify panel surveillance was performed','N','{
  "defaultValue": "N/A"
}','Verify panel surveillance was performed','BOOLEAN','N/A, YES, NO','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADP1','PROCEDURE',5,'Y','Procedure','N','{
"disableForCorrective": true
}','Procedure','DROPDOWN','LO14 (FOR MANUAL LADLE), LO15 (FOR MANUAL TORCH)','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','TRANDUC_NO',5,'Y','Tranduc No','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','Tranduc No','TEXTFIELD',null,'NONE',null,9);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','ST_PRS',5,'Y','ST PRS','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','ST PRS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADC4','PROCEDURE',5,'Y','Procedure','N','{
"disableForCorrective": true
}','Procedure','DROPDOWN','LO11 (FOR LEAD STRIP CAULKED)','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADC4','NDT_USED',5,'Y','NDT Used','N',null,'NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','INTERPASS_1',9,'Y',null,'N',null,'Interpass part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','INTERPASS_1',6,'Y',null,'N',null,'Interpass part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','INTERPASS_1',6,'Y',null,'N',null,'Interpass part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','LOCATION',2,'Y','Fit Location: Groton/QP/NNS/Other','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["OTHER"]
    }
}','Fit location','DROPDOWN','GROTON,QP,OTHER','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','SHEATHING_PLATE_WELDING_ORIENTATION',5,'Y','Sheathing Plate Weld Orientation (FLAT/VERTICAL/OVERHEAD)','N',null,'Sheathing Plate Weld Orientation','DROPDOWN','FLAT, VERTICAL, OVERHEAD','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','SHIP_SHOP',3,'Y','Select SHIP JOINT or SHOP JOINT.  If ship then frame, comp, lvl, clock oqe is required.','N','{
  "attributeGroups": [
    {
      "values": ["SHIP JOINT"],
      "action": "ENABLE",
      "childOQES": ["FRAME","COMPARTMENT","DECK_LEVEL","CLOCK_LOCATION"]
    }
,
    {
      "values": ["SHOP JOINT"],
      "action": "ENABLE",
      "childOQES": ["FIT_UP_PIPE_LOC"]
    }
],
  "defaultValue":""
}','Ship or Shop Joint','DROPDOWN','SHIP JOINT, SHOP JOINT','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','EVAL_METHOD_USED',6,'N','10% Evaluation Method Used?','N',null,'10% Evaluation Method Used?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','ADJACENT_HOTWORK_COMPLETE',6,'Y','Is Adjacent Hotwork Complete? (Y/N)','N','{
"allowNo": false
,
"superUserOverride": true
}','Is Adjacent Hotwork Complete?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','NDT_PROCEDURE',6,'Y','Record NDT Procedure.  ','N','{
    "commentReqs": {
        "type": "ENTRY"
    },
    "parentOQE": "SHOT_QUAL_SAT"
,
  "defaultValue": ""
,
    "listItemsAdditionalData": [
    {
        "name":"MDD-01270",
        "ndtType":"RT",
        "pqsValidation":true,
        "qualid":"RRNN"
    }
]
}','NDT Procedure','DROPDOWN_ENTRY','MDD-01270','NONE','SIGN_PARTIAL_KICK',30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','BASE_MAT_INDICATION_WZ',6,'Y','Is the Base Material Indication Inside of The Weld Zone?','N','{
  "parentOQE": "BASE_MAT_INDICATION_NOT_FOUND",
  "defaultValue": ""
}','Is the Base Material Indication Inside of The Weld Zone?','DROPDOWN','INSIDE, OUTSIDE, BOTH','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','MFR_DATE_YR-L2',6,'N','"MFR DATE YR-L2 Is a user input field limited to 2 characters for two digit year
Field Length = 2 Characters"
','N','{
"helperText": "Indicates the year the L2 portion of the fitting (hose assembly) was manufactured.   year=YY"
,
  "parentOQE": "VENDOR_HOSE"
}','MFR DATE YR-L2','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADP1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP TRADE RTI','LEADP1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT BASE MATERIAL 5XVT','P2','KICKREASON2',102,'N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT BASE MATERIAL 5XVT','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT BASE MATERIAL 5XVT','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','TECH_SHEET_USED',2,'Y',null,'N',null,'Technique sheet used','DROPDOWN',null,'NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','WEI_NUMBER',3,'N',null,'N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','PRE_HEAT_1',4,'Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','INTERPASS_1',5,'Y',null,'N',null,'Interpass part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','WELD_PROCESS',6,'Y',null,'N','{
  "attributeGroups": [
    {
      "values": ["SAW A","SAW M"],
      "action": "ENABLE",
      "childOQES": ["FLUX_LOT"]
    }
],
  "defaultValue":""
}','Weld process','DROPDOWN','GTA,GTA A,GTA M,GTAHSM,GTAHWA,GTAP A,SAW A,SAW M,SMA','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','FLUX_LOT',7,'Y',null,'N','{
  "parentOQE": "WELD_PROCESS",
  "defaultValue": ""
}','Flux lot','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','FILLERS_COLLECTION',8,'N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BASE MATERIAL WELD BUILD-UP','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CORRECT RECORD','P2','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CORRECT RECORD','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CORRECT RECORD','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CORRECT RECORD','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CORRECT RECORD','P2','RECORD_SAT',1,'Y','Is corrected record satisfactory?','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Is corrected record satisfactory?','BOOLEAN',null,'NONE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT LAYER 5XVT','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADF1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP SCRIBE LINE INSP','LEADP1','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('GRADE A','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADF1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP SCRIBE LINE INSP','LEADP1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADP1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP TRADE RTI','LEADP1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND RTI','LEADL3','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADL3','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS NQI FA','LEADC4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADC4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS RTI','LEADC4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADC4','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT LAYER 5XVT','P2','KICKREASON2',102,'N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','KICKREASON2',102,'N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P2','KICKREASON2',102,'N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','THICKESS_MEM_1',11,'N',null,'N',null,'Thickest mem is part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','THICKESS_MEM_2',12,'N',null,'N',null,'Thickest mem is part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','THICKESS_MEM_1',8,'N',null,'N',null,'Thickest mem is part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','THICKESS_MEM_1',8,'N',null,'N',null,'Thickest mem is part 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','THICKESS_MEM_2',9,'N',null,'N',null,'Thickest mem is part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','THICKESS_MEM_2',9,'N',null,'N',null,'Thickest mem is part 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY LAYER','POLY','POLY_KIND',2,'Y','Kind (PE/PPC/SPP)','N','{
  "attributeGroups": [
    {
      "values": ["PE"],
      "action": "DEFAULT",
      "childOQES": ["POLY_TYPE"]
,
      "childDefault":"HDPE"
    }
,
    {
      "values": ["PPC"],
      "action": "DEFAULT",
      "childOQES": ["POLY_TYPE"]
,
      "childDefault":"V"
    },
    {
      "values": ["SPP"],
      "action": "DEFAULT",
      "childOQES": ["POLY_TYPE"]
,
      "childDefault":"BEAD"
    }
  ]
,
  "defaultValue":""
}','Kind','DROPDOWN','PE,PPC,SPP','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCI','POLY','TOTAL_INSTALLED_POLY_CHECK',2,'Y','Verify total installed shielding thickness, kind, type, and washer layers (Y/N)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify total installed shielding thickness, kind, type, and washer layers','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NQCE','POLY','VERIFIED_PPC_TOTAL_THK',2,'Y','Verify PPC Total (inches)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify PPC Total (inches)','BOOLEAN',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','OVER_STEEL_OR_LEAD_BAY_IDS',2,'Y','If over STEEL or LEAD: List Panel IDs','N','{
  "parentOQE": "OVER_STEEL_OR_LEAD",
  "defaultValue": ""
}','List Panel IDs','TEXTFIELD',null,'NONE',null,50);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADB4','BADGE_NUMBER3',3,'N','Badge Number 3','N','{
"disableForCorrective": true
}','Badge Number 3','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS TFA','LEADB4','DIMS',3,'Y','Dimensions','N',null,'Dimensions','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP SCRIBE LINE INSP','LEADP1','REF_LINE',3,'Y','Ref Line','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Ref Line','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND RTI','LEADL3','READY_TO_INSPECT',3,'Y','Ready to Inspect','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Ready to Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS VT INSP','LEADB4','THICKNESS',3,'Y','Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS UT INSP','LEADB4','ROOT_BOND',3,'Y','Root Bond','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": "NO"
}','Root Bond','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','LOCATION',3,'Y','Fit Location: Groton/QP/NNS/Other','N',null,'Fit Location','DROPDOWN','GROTON,QP,NNS','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','PRE_HEAT_1',3,'Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','NUMBER',null,'INTEGER',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','TECH_SHEET_REV',3,'Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P1','VALVE_FLOW',3,'Y','Verify Valve Flow or NA','N',null,'Verify Valve Flow','BOOLEAN','N/A,SAT','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P1','5X_VT_PERF_MEMBER1',3,'Y',null,'N','{
  "parentOQE": "IS_THIS_REFIT",
  "defaultValue": "N/A"
}','Was 5XVT performed for member 1?','BOOLEAN','N/A, YES','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSE','FL1',3,'N','Overall length of the first leg of a 90'' dogleg or single leg hose assembly
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches','N','{
"helperText": "Free hose length (visible hose) of the first leg of a dogleg hose assembly or single leg hose assembly as installed."
}','FL1','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P1','HEAT_TREATED',3,'Y','Heat Treated/Stress relieved?','N',null,'Heat Treated/Stress relieved?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','KICKREASON3',3,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','FL1',3,'Y','Overall length of the first leg of a 90'' dogleg or single leg hose assembly
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches','N','{
"helperText": "Free hose length (visible hose) of the first leg of a dogleg hose assembly or single leg hose assembly as installed."
}','FL1','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CONSUMABLE INSERT','P1','INSERT_SIZE',3,'Y','When a consumable insert is used, enter the core size of the insert in the TACK row.','N',null,'Size','NUMBER',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT NDT','P1','PENETRANT_DEV_MAN',3,'Y','OTHER Penetrant Developer Manufacturer selection requires a comment with authorizing document to be entered.','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["OTHER"]
    }
,
   "defaultValue":"SHERWIN DUBL-CHEK DP-50"
}','Penetrant Developer Manufacturer','DROPDOWN','SHERWIN DUBL-CHEK DP-50, OTHER','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT LAYER INSPECTION','P1','PENETRANT_DEV_MAN',3,'Y','OTHER Penetrant Developer Manufacturer selection requires a comment with authorizing document to be entered.','N',null,'Penetrant Developer Manufacturer','DROPDOWN','SHERWIN DUBL-CHEK DP-50, OTHER','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','BLEND_COMPLETE',3,'Y','Is Blend Complete?','N','{
  "parentOQE": "BLEND_REQUIRED",
  "defaultValue": "NO"
}','Is Blend Complete?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RECORDS REVIEW','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT KICK REWORK','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PT MT KICK REWORK','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','WEI_NUMBER',3,'N',null,'N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','MFR_DATE_YR-L1',3,'N','"MFR DATE YR-L1 Is a user input field limited to 2 characters for two digit year
Field Length = 2 Characters"
','N','{
"helperText": "Indicates the year the L1 portion of the fitting (hose assembly) was manufactured.  year=YY"
,
  "parentOQE": "VENDOR_HOSE"
}','MFR DATE YR-L1','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL PT MT INSP','P1','PENETRANT_DEV_MAN',3,'Y','OTHER Penetrant Developer Manufacturer selection requires a comment with authorizing document to be entered.','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["OTHER"]
    }
,
   "defaultValue":"SHERWIN DUBL-CHEK DP-50"
}','Penetrant Developer Manufacturer','DROPDOWN','SHERWIN DUBL-CHEK DP-50, OTHER','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT NDT','P1','NDT_PROCEDURE',2,'Y','Record NDT Procedure.  ','N','{
    "commentReqs": {
        "type": "ENTRY"
    },
    "conditions": [
        {
            "type": "FILTER",
            "condition": "All_NDTProcedure_HasNDTType",
            "filter": "All_NDTProcedure_FilterByNDTType"
        }
    ],
    "listItemsAdditionalData": [
        {
            "name":"SSP 03.25-01",
            "ndtType":"MT",
            "pqsValidation":true,
            "qualid":"MT-Y"
        },
        {
            "name":"MDD-02763",
            "ndtType":"PT",
            "pqsValidation":true,
            "qualid":"PTNN"
        },
        {
            "name":"MDD-02281",
            "ndtType":"5X",
            "pqsValidation":false
        }
    ],
    "parentOQE": "NDT_TYPE"
,
    "defaultValue": ""
}','NDT Procedure','DROPDOWN_ENTRY','SSP 03.25-01, MDD-02763, MDD-02281','NONE',null,30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','BLEND_REQUIRED',2,'Y','Is Blend Required?','N','{

  "attributeGroups": [

    {

      "values": ["YES"],

      "action": "ENABLE",

      "childOQES": ["BLEND_COMPLETE"]

    }

  ]
,
  "defaultValue": "NO"

}','Is Blend Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PT MT KICK REWORK','P1','DEPTH_OF_EXCAVATION',2,'N','Depth of Excavation ','N','{
  "parentOQE": "WELDING_REQUIRED",
  "defaultValue": ""
}','Depth of Excavation ','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT SHOOTER','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('INT KICK REWORK','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FVT KICK REWORK','P1','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('GRADE A','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROOT LAYER 5XVT','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS RTI','LEADC4','BADGE_SIGNING_FOR',2,'Y','Super User Badge Override','N',null,'Which of the following badges are you signing for?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BURN JS RTI','LEADB4','BADGE_SIGNING_FOR',2,'Y','Super User Badge Override','N',null,'Which of the following badges are you signing for?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP TRADE RTI','LEADP1','BADGE_SIGNING_FOR',2,'Y','Super User Badge Override','N',null,'Which of the following badges are you signing for?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('REFIT','P2','NEW_MATERIAL_MEMBER1',2,'Y','Is this new material for part 1?','N','{
  "parentOQE": "IS_THIS_REFIT",
  "defaultValue": "NO"
}','Is this new material for part 1?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','MFR_DATE_QTR-L1',2,'N','Indicates the yearly quarter the L1 portion of the fitting (hose assembly) was manufactured.','N','{
"helperText": "Indicates the yearly quarter the L1 portion of the fitting (hose assembly) was manufactured."
,
  "parentOQE": "VENDOR_HOSE"
}','MFR DATE QTR-L1','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','FL1',2,'N','Overall length of the first leg of a 90'' dogleg or single leg hose assembly
Any situtions where a leg can be over 100 inches?  Customer notes Yes- need to be able to record 100+ inches','N','{
"helperText": "Free hose length (visible hose) of the first leg of a dogleg hose assembly or single leg hose assembly as installed."
,
  "parentOQE": "VENDOR_HOSE",
  "defaultValue": ""
}','FL1','TEXTFIELD',null,'NONE','1',6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB RTI','LEADF1','SHEET_FAB_RTI',2,'Y','Verify Lead Sheet FAB Ready to Inspect','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify Lead Sheet FAB Ready to Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','ID_STAMP_CORRECT',2,'Y',null,'N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
,
"allowNo": false
,
 "superUserOverride": true
}','ID Stamp Is Correct','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP SCRIBE LINE INSP','LEADP1','SCRIBE_LINE',2,'Y','Scribe Line','N',null,'Scribe Line','TEXTFIELD',null,'NONE',null,22);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADP1','BADGE_NUMBER2',2,'N','Badge Number 2','N','{
"disableForCorrective": true
}','Badge Number 2','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP VT INSP','LEADP1','PIP_GAP_ACCEPTABLE',2,'Y','PIP Gap Acceptable','N','{
"allowNo": false
,
 "superUserOverride": true
}','PIP Gap Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP UT INSP','LEADP1','FULL_BOND',2,'Y','Full Bond','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": "NO"
}','Full Bond','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND RTI','LEADL3','NUMBER_OF_LAYERS',2,'Y','Number of Layers','N',null,'Number of Layers','DISPLAY',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','ID_STM',2,'Y','ID STM','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','ID STM','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADC4','BADGE_NUMBER2',2,'N','Badge Number 2','N','{
"disableForCorrective": true
}','Badge Number 2','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS NQI FA','LEADC4','PRES',2,'Y','PRES','N',null,'PRES','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADC4','VIS_GAP',2,'Y','Vis Gap','N',null,'Vis Gap','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','VIS_GAP',2,'Y','Vis Gap','N',null,'Vis Gap','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PIP IV INSP','LEADP1','IPV_INSP_SAT',2,'Y','In Process Visual Insp Sat ','N','{
  "parentOQE": "NDT_USED"
,
"defaultValue": "NO"

,
"allowNo": false
,
 "superUserOverride": true
}
','In Process Visual Insp Sat ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','R/B',2,'Y','Retainer Bar','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "specialRules": [
    {
      "secondaryIDNot": ["C4"],
      "action": "DISABLE"
    }
  ]
}','Retainer Bar','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('BUDDY CHECK','P2','LINEAR_POSITION',2,'Y','Verify Linear Position or NA','N',null,'Verify linear position','BOOLEAN','N/A,SAT','NONE',null,25);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P2','VALVE_INTERNALS_REINSTALLED',3,'Y','Valve internals reinstalled?','N',null,'Valve internals reinstalled?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY CHECK','POLY','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB RTI','LEADF1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHEET FAB VT INSP','LEADF1','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('CAULK JS VT INSP','LEADF4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADF4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG RTI','LEADL6','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('QA NQC REVIEW','LEADL6','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('ROASSIGN','LEADB4','KICKREASON1',101,'Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','DEPTH_OF_EXCAVATION_DISP_B',9,'Y','Depth of Excavation','N','{
  "parentOQE": "ALLOWABLE_INDICATION_SAT",
  "defaultValue": ""
}','Depth of Excavation ','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','MOTHERHOOD_REV',9,'Y',null,'N',null,'Motherhood Rev','TEXTFIELD',null,'NONE',null,2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','DEFECT_CODE_1',9,'N','Defect Code 1','N','{
  "parentOQE": "SHOT_QUAL_SAT"
,
  "defaultValue": ""
}','Defect Code 1','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','WELD_PROCESS',9,'Y','Record Weld Process','N','{
  "attributeGroups": [
    {
      "values": ["SAW"],
      "action": "ENABLE",
      "childOQES": ["FLUX_LOT"]
    }
  ]
}','Weld Process','DROPDOWN_ENTRY','GTA, GTA  A, GTA  M, GTAHSM, GTAHWA, GTAP A, GTAP M, SAW  A, SAW  M, SMA','NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','VERIFY_FILLER_COMPAT',9,'N','Filler Compatible?','N',null,'Filler Compatible?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','AVAILABLE_POLY_DEPTH3',10,'N','For three thicknesses only, Enter Depth: (T1="_ inches",T2="_ inches",T3="_inches")','N','{
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":5,
  "allowNegative": false
}','Enter Depth 3 if applicable (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','NDT_USED',10,'Y','NDT Used','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL DMG VT INSP','LEADL6','FINAL_INSP_DMG',10,'Y','Final Inspection of Damage To Lead Panel Surface','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
}','Final Inspection of Damage To Lead Panel Surface','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','CONS_INS_COMPATIBLE',10,'N','If joint type is WB, ask if Consumable Insert is compatible','N',null,'Is Consumable Insert Compatible?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','DEFECT_CODE_2',10,'N','Defect Code 2','N','{
  "parentOQE": "SHOT_QUAL_SAT"
,
  "defaultValue": ""
}','Defect Code 2','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','INSERT_MATERIAL_TYPE',16,'Y','When a consumable insert is used, enter the material type in the TACK row.','N',null,'Con insert material type','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','REPAIR_WELDING_REQ',10,'Y','Is Repair Welding Required?','N','{
  "parentOQE": "REMOVE_INDICATIONS",
  "defaultValue": "NO"
}','Is Repair Welding Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','INSTALL_DATE_QTR',10,'Y','Indicates the yearly quarter that the fitting (hose assembly) was installed.','N','{
"helperText": "Indicates the yearly quarter that the fitting (hose assembly) was installed."
}
','INSTALL DATE-QTR','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','FLUX_LOT',10,'Y','Flux Lot','N','{
 "parentOQE": "WELD_PROCESS",
 "defaultValue": ""
}','Flux Lot','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','PART_2_MIC',10,'Y','Record Part 2 MIC #','N',null,'Part 2 MIC Number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','WELD_PROCESS',10,'Y','Record Weld Process','N','{
  "attributeGroups": [
    {
      "values": ["SAW"],
      "action": "ENABLE",
      "childOQES": ["FLUX_LOT"]
    }
  ]
}','Weld Process','DROPDOWN_ENTRY','GTA, GTA  A, GTA  M, GTAHSM, GTAHWA, GTAP A, GTAP M, SAW  A, SAW  M, SMA','NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','REPAIR_WELDING_REQ_DISP_B',11,'Y','Depth of Excavation','N','{
  "parentOQE": "ALLOWABLE_INDICATION_SAT",
  "defaultValue": "NO"
}','Is Repair Welding Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','FLUX_LOT',11,'Y','Flux Lot','N','{
  "parentOQE": "WELD_PROCESS",
  "defaultValue": ""
}','Flux Lot','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','INSERT_SIZE',17,'Y','When a consumable insert is used, enter the core size of the insert in the TACK row.','N',null,'Con insert size','NUMBER',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','WELD_PROCESS',11,'Y','Record Weld Process','N',null,'Weld Process','DROPDOWN_ENTRY','GTA, GTA  A, GTA  M, GTAHSM, GTAHWA, GTAP A, GTAP M, SAW  A, SAW  M, SMA','NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NONWELD','FLEXHOSEI','INSTALL_DATE_YR',11,'Y','Indicates the year that the fitting (hose assembly) was installed.
','N','{
"helperText": "Indicates the year that the fitting (hose assembly) was installed.  year=YY"
}','INSTALL DATE-YR','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','INSPECT_HYDRO-QTR',11,'Y','Indicates the yearly quarter and the fitting (hose assembly) inspection and hydrostatic tests were completed.','N','{
"helperText": "Indicates the yearly quarter the fitting (hose assembly) inspection and hydrostatic tests were completed."
}','INSPECT HYDRO-QTR','DROPDOWN','1,2,3,4,NA','NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P1','FILLERS_COLLECTION',11,'N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT VIEWER','P1','DEFECT_CODE_3',11,'N','Defect Code 3','N','{
  "parentOQE": "SHOT_QUAL_SAT"
,
  "defaultValue": ""
}','Defect Code 3','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P1','PART_2_RMR_NUM',11,'N','Record RMR # (If Part 2 on Hold or Rejected)','N','{
"helperText": "If Part 2 on Hold or Rejected"
}','Part 2 RMR Number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','FILLERS_COLLECTION',15,'N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','INSP_OF_SHIM',11,'N','Inspection of Shim','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["YES"]
    },
    "collectionParent": "SHT_LAND_VT_COLLECTION"
}','Inspection of Shim','BOOLEAN','N/A, YES, NO','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','DEPTH_SAT_FOR_POLY',11,'Y','Is Depth SAT for Poly? Y/N','N','{
"allowNo": false
,
"superUserOverride": true
}','Is Depth SAT for Poly? ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('SHT LAND VT INSP','LEADL3','LEAD_GRADE',12,'Y','Lead Grade','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["Other"]
    },
    "collectionParent": "SHT_LAND_VT_COLLECTION"
}','Lead Grade','DROPDOWN','GRADE D,
GRADE C,
OTHER','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('RT KICK REWORK','P1','ADDT_WELDING_REQ',12,'Y','Is Additional Welding Required?','N','{
  "parentOQE": "REMOVE_INDICATIONS",
  "defaultValue": "NO"
}','Is Additional Welding Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD ROOT LAYER','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('WELD INTERMEDIATE OR FINAL LAYER','P1','FILLERS_COLLECTION',12,'N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('NON WELD INSPECTION','FLEXHOSE','INSPECT_HYDRO-YR',12,'Y','Indicates the year the fitting (hose assembly) inspection and hydrostatic tests were completed. ','N','{
"helperText": "Indicates the year the fitting (hose assembly) inspection and hydrostatic tests were completed.  year=YY"
}','INSPECT HYDRO-YR','TEXTFIELD',null,'NONE','1',2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('PLY PRE','POLY','POLY_STOPLIGHT_STATUS',12,'Y','Poly Stoplight Status: pull down (RED/GREEN/YELLOW)','N',null,'Poly Stoplight Status','DROPDOWN','GREEN, YELLOW, RED','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('TACK','P1','FILLERS_COLLECTION',12,'N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FIT','P2','WORK_PERFORMED_DATE',104,'Y','Work performed date','N','{
"helperText": "Select a Date"
}','Date work performed','DATE',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('FINAL LAYER VT','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE,PROCESS_TYPE,OQE,OQE_ORDER,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('GRADE A','P2','KICKREASON3',103,'N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
-- Unable to render INDEX DDL for object PPLSCPJ.ROUTING_TYPE_OQES_PK with DBMS_METADATA attempting internal generator.
CREATE UNIQUE INDEX PPLSCPJ.ROUTING_TYPE_OQES_PK ON PPLSCPJ.ROUTING_TYPE_OQES (ROUTING_TYPE ASC, PROCESS_TYPE ASC, OQE ASC) 
LOGGING 
TABLESPACE PAPERLESS_CPJ 
PCTFREE 10 
INITRANS 2 
STORAGE 
( 
  INITIAL 65536 
  NEXT 1048576 
  MINEXTENTS 1 
  MAXEXTENTS UNLIMITED 
  BUFFER_POOL DEFAULT 
) 
NOPARALLEL
