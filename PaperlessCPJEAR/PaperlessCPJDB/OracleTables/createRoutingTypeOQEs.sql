--------------------------------------------------------
--  File created - Wednesday-April-05-2023   
--------------------------------------------------------
--------------------------------------------------------
--  DDL for Table ROUTING_TYPE_OQES
--------------------------------------------------------

  CREATE TABLE "PPLSCPJ"."ROUTING_TYPE_OQES" 
   (	"PROCESS_TYPE" VARCHAR2(20 BYTE), 
	"ROUTING_TYPE" VARCHAR2(20 BYTE), 
	"OQE_ORDER" NUMBER, 
	"OQE" VARCHAR2(75 BYTE), 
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
  PCTFREE 10 PCTUSED 40 INITRANS 1 MAXTRANS 255 NOCOMPRESS LOGGING
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM" ;
REM INSERTING into PPLSCPJ.ROUTING_TYPE_OQES
SET DEFINE OFF;
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',3,'FINAL_ID_ACCESSIBILE','Y','Final ID Accessible? (0-100)','N',null,'Final ID Accessible? (0-100)','BOOLEAN_SINGLE_ENTRY',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',4,'NDT_DISPOSITION_DATE','Y','NDT Disposition Date ','N',null,'NDT Disposition Date (MM/DD/YYYY)','TEXTFIELD',null,'NONE','DATE',10);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',1,'IS_THIS_REFIT','Y','Confirm with the fitter that this is truly a Refit of existing material scenario.','N',null,'Joint Previously Tacked or Welded?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',8,'INSERT_MIC','Y','When a consumable insert is used, enter the T/N number in the TACK row.
','N',null,'Insert MIC Number','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT UNSAT CORRECTED',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT NDT',102,'KICKREASON2','N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT NDT',1,'NDT_PROCEDURE','Y','Record Root 5X VT done.  For P2 only available option is 5XVT.','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["Other"]
    }
}','NDT Procedure','DROPDOWN','5XVT','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',9,'INSERT_MATERIAL_TYPE','Y','When a consumable insert is used, enter the material type in the TACK row.','N',null,'Insert Material Type','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',10,'INSERT_SIZE','Y','When a consumable insert is used, enter the core size of the insert in the TACK row.','N',null,'Insert Size','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT UNSAT CORRECTED',2,'5XVT_EXCAVATION','Y','5X VT Excavation Question','N',null,'If more welding required, has 5XVT of excavation been performed?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT UNSAT CORRECTED',1,'WELDING_REQUIRED','Y','Welding Required Question','N',null,'Is more welding required?','BOOLEAN',null,'WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','POST TACK INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','PRE-TACK INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',102,'KICKREASON2','N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','GRADE A',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','BUDDY CHECK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',7,'WELDER_COUNT','Y',null,'N',null,'Welder Count','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',2,'TECH_SHEET_REV','Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',1,'TECH_SHEET','Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',2,'TECH_SHEET_REV','Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',11,'FILLERS_COLLECTION','N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',8,'FILLERS_COLLECTION','N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','POST TACK INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT UNSAT CORRECTED',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT NDT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','UNSAT CORRECTED',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','POST TACK INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','PRE-TACK INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','BUDDY CHECK',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','BUDDY CHECK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','BUDDY CHECK',1,'ROLL_ANGLE','Y','Verify Roll Angle or NA','N',null,'Verify Roll Angle','DROPDOWN','SAT, NA','NONE',null,25);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','BUDDY CHECK',2,'LINEAR_POSITION','Y','Verify Linear Position or NA','N',null,'Verify Linear Position','DROPDOWN','SAT, NA','NONE',null,25);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','BUDDY CHECK',3,'VALVE_FLOW','Y','Verify Valve Flow or NA','N',null,'Verify Valve Flow','DROPDOWN','SAT, NA','NONE',null,25);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','UNSAT CORRECTED',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','UNSAT CORRECTED',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',1,'NDT_PROCEDURE','Y','Record NDT Procedure.  For P2 only available option is VT.','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["OTHER"]
    }
}','NDT Procedure','DROPDOWN','SSP 03.11 (VT), OTHER','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','GRADE A',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','PRE-TACK INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','POST TACK INSP',1,'BUDDY_CHECK_REQUIRED','Y','Buddy Check is a required oqe that dictates to the state transition table whether we go to Buddy Check Routing on sign','N',null,'Is Buddy Check required?','BOOLEAN',null,'BUDDY_CHECK_REQUIRED',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',2,'ID_OK','Y','Final NDT OQE ID OK','N',null,'Final NDT ID OK?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',3,'PRE_HEAT_1','Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',4,'PRE_HEAT_2','N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','PRE-TACK INSP',1,'GRADE_A','Y','Grade A is a required oqe that dictates to the state transition table whether we go to GRADE A Routing or Pre-Tack-Inspection Routing on sign.','N',null,'Is Grade A inspection required?','BOOLEAN',null,'GRADE_A_TRUE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',5,'INTERPASS_1','Y',null,'N',null,'Interpass 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',5,'INTERPASS_1','Y',null,'N',null,'Interpass 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',6,'INTERPASS_2','N',null,'N',null,'Interpass 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',3,'PRE_HEAT_1','Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',4,'PRE_HEAT_2','N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',7,'MOTHERHOOD_REV','Y',null,'N',null,'Motherhood Rev','TEXTFIELD',null,'NONE',null,2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',1,'TECH_SHEET','Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',2,'TECH_SHEET_REV','Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',3,'PRE_HEAT_1','Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',4,'PRE_HEAT_2','N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',6,'INTERPASS_2','N',null,'N',null,'Interpass 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',7,'WEI_NUMBER','N',null,'N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',1,'TECH_SHEET','Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','UNSAT CORRECTED',1,'WELDING_REQUIRED','Y','Welding Required Question','N',null,'Is more welding required?','BOOLEAN',null,'WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',8,'FILLER_MIC','Y',null,'N',null,'Filler MIC','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',9,'FILLER_MATERIAL_TYPE','Y',null,'N',null,'Filler Material Type','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',1,'PLUG_SERIAL_NUMBER','N','Lanyard Plug OQE','N',null,'Plug Serial Number','BOOLEAN_SINGLE_ENTRY',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',6,'SHIP_SHOP','Y','Select SHIP JOINT or SHOP JOINT.  If ship then frame, comp, lvl, clock oqe is required.','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',7,'FRAME_COMP_LVL_CLOCK','Y','Enter the following:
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',10,'INSERT_MATERIAL_TYPE','Y','When a consumable insert is used, enter the material type in the TACK row.','N',null,'Insert Material Type','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',11,'INSERT_SIZE','Y','When a consumable insert is used, enter the core size of the insert in the TACK row.','N',null,'Insert Size','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',9,'INSERT_MIC','Y','When a consumable insert is used, enter the T/N number in the TACK row.
','N',null,'Insert MIC Number','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',8,'ACTUAL_DIMENSION','N','On Paper Card this is normally entered in the comments section.  

When the reference line on the fitting of a refit joint is other than a 1/2? from the socket face, enter the actual dimension.

When valves are received with the internals removed, enter ?internals removed.? The purpose of this notation is to inform the welders that controlled heat input welding may be required if the valve internals have NOT been removed. Validation of this entry (or lack of entry) by QA Records is not required.

For Inconel 625 pipe-to-fitting joints that have been counterbored and require radiography, measure each counterbored item and enter the minimum measured thickness. Vibroetch the minimum measured thickness on the pipe or fitting that was counterbored.
NOTE For HII-NNS tie-in weld joints, see Policy section 2.R.','N',null,'Actual Dimension of Socket Ref Line (if not equal to 1/2)','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',2,'WEI_NUMBER','N','Welding Engineering Instruction, Block 29: Enter the applicable WEI number. Leave blank if there are no applicable WEIs.','N',null,'WEI Number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',4,'ACTUAL_WALL_THICK','Y','WALL DMT, Block 8: Enter the design material thickness, such as 00.120. When the drawing requires that material thickness be measured at fitup (e.g., joint is fitting to fitting), enter 00.000.','N',null,'Actual Wall Thickness','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',5,'INTERPASS_1','Y',null,'N',null,'Interpass 1','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',3,'DRAWING_REV','Y','Make an entry or no entry, per the following:
1) When fabricating in accordance with a traveler, enter the revision letter of the drawing preprinted in Block 3.
2) When fabricating in accordance with a Maintenance Requirement Procedure (MRP) work package, make no entry in Block 4.
','N',null,'Drawing Revision','TEXTFIELD',null,'NONE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',10,'FILLER_MATERIAL_SIZE','Y',null,'N',null,'Filler Material Size','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',5,'LOCATION','Y','Fit Location: Groton/QP/NNS/Other','N',null,'Fit Location','DROPDOWN','GROTON,QP,NNS','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','PRE-TACK INSP',2,'PLUG_REMOVED','N','If plug used in previous step ask if it has been removed.  Enter Serial Number of plug.','N',null,'Was a plug used and has it been removed?  Enter Serial Number if yes.','BOOLEAN_SINGLE_ENTRY',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',6,'INTERPASS_2','N',null,'N',null,'Interpass 2','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',4,'NEW_MATERIAL_MEMBER2','Y',null,'N',null,'Is this new material for member 2? (NA if not previously tacked or welded)','DROPDOWN','NA, YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',3,'5X_VT_PERF_MEMBER1','Y',null,'N',null,'Was 5XVT performed for member 1? (NA if not previously tacked or welded)','DROPDOWN','NA, YES','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',5,'5X_VT_PERF_MEMBER2','Y',null,'N',null,'Was 5XVT performed for member 2? (NA if not previously tacked or welded)','DROPDOWN','NA, YES','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','GRADE A',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT NDT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT UNSAT CORRECTED',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',2,'NEW_MATERIAL_MEMBER1','Y',null,'N',null,'Is this new material for member 1? (NA if not previously tacked or welded)','DROPDOWN','NA, YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',1,'OVER_STEEL_OR_LEAD','Y','Over Steel or Lead? (NA/STEEL/LEAD)','N','{
  "attributeGroups": [
    {
      "values": ["STEEL", "LEAD"],
      "action": "ENABLE",
      "childOQES": ["OVER_STEEL_OR_LEAD_BAY_IDS"]
    }
  ]
,
  "defaultValue":""
}','Over Steel or Lead?','DROPDOWN','NA, STEEL, LEAD','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',3,'MULTI_PANEL_BAY','Y','Part of a Multi Panel Bay? (Y/N)','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',5,'SHEATHING_PLATE_WELDING_ORIENTATION','Y','Sheathing Plate Weld Orientation (FLAT/VERTICAL/OVERHEAD)','N',null,'Sheathing Plate Weld Orientation','DROPDOWN','FLAT, VERTICAL, OVERHEAD','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',6,'ADJACENT_HOTWORK_COMPLETE','Y','Is Adjacent Hotwork Complete? (Y/N)','N',null,'Is Adjacent Hotwork Complete?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',7,'BAY_LEAD_CLEANLINESS','Y','Is cleanliness of bay preservation, and lead surface (as applicable), acceptable? (Y/N)','N',null,'Is cleanliness of bay preservation, and lead surface, acceptable?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',12,'POLY_STOPLIGHT_STATUS','Y','Poly Stoplight Status: pull down (RED/GREEN/YELLOW)','N',null,'Poly Stoplight Status','DROPDOWN','GREEN, YELLOW, RED','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',4,'POLY_KIND','Y','Kind (PE/PPC/SPP)','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',5,'POLY_TYPE','Y','Type (HDPE/V/BEAD)','N','{
  "parentOQE": "POLY_KIND",
  "defaultValue": ""
}','Type','DROPDOWN','HDPE,V,BEAD','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',6,'WASHER_LAYER','Y','Washer Layer? (Y/N)','N',null,'Washer Layer?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',7,'LAST_LAYER','Y','Is this the last layer? (Y/N)','N',null,'Is this the last layer?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY CHECK',1,'STOPLIGHT_REVIEW_SAT','Y','Review installed poly layer(s) and verify work is SAT? (Y/N)','N',null,'Reviewed installed poly layer(s) and verified work is SAT?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',1,'VERIFIED_DRAWING_MIN_THK','Y','Verify drawing minimum shielding thickness (Y/N)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify drawing minimum shielding thickness','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',2,'TOTAL_INSTALLED_POLY_CHECK','Y','Verify total installed shielding thickness, kind, type, and washer layers (Y/N)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify total installed shielding thickness, kind, type, and washer layers','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',7,'CANNING_PLATE_LOCATION_SAT','Y','Verify canning plate (can cover) location SAT for plate location to poly gap (NA/YES/NO)','N','{
  "defaultValue": "NO"
,
  "allowNo": false
,
"superUserOverride": false
}','Verify canning plate location SAT for plate location to poly gap','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCE',1,'VERIFIED_HDPE_TOTAL_THK','Y','Verify HDPE Total (inches)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify HDPE Total (inches)','BOOLEAN',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCE',2,'VERIFIED_PPC_TOTAL_THK','Y','Verify PPC Total (inches)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify PPC Total (inches)','BOOLEAN',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCE',3,'VERIFIED_TOTAL_SHIELD_THK','Y','Verify Total Shielding Installed (inches)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify Total Shielding Installed (inches)','BOOLEAN',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCE',4,'VERIFIED_BEAD_TOTAL_THK','Y','Verify Bead Total (inches)','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify Bead Total (inches)','BOOLEAN',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',2,'OVER_STEEL_OR_LEAD_BAY_IDS','Y','If over STEEL or LEAD: List Panel IDs','N','{
  "parentOQE": "OVER_STEEL_OR_LEAD",
  "defaultValue": ""
}','List Panel IDs','TEXTFIELD',null,'NONE',null,50);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',4,'MULTI_PANEL_BAY_IDS','Y','If part of Multi Panel Bay: List Panel Ids','N','{
  "parentOQE": "MULTI_PANEL_BAY",
  "defaultValue": ""
}','List Panel IDs','TEXTFIELD',null,'NONE',null,50);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',8,'AVAILABLE_POLY_DEPTH1','Y','For one thickness, Enter Depth: ("_ inches")','N',null,'Enter Depth 1 (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',9,'AVAILABLE_POLY_DEPTH2','N','For two thicknesses only, Enter Depth: (T1="_ inches",T2="_ inches")','N',null,'Enter Depth 2 if applicable (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',10,'AVAILABLE_POLY_DEPTH3','N','For three thicknesses only, Enter Depth: (T1="_ inches",T2="_ inches",T3="_inches")','N',null,'Enter Depth 3 if applicable (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',1,'LAYER_THICKNESS1','Y','For one thickness, Enter Depth: ("_ inches")','N',null,'Enter Thickness 1 (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',2,'LAYER_THICKNESS2','N','For two thicknesses only, Enter Depth: (T1="_ inches",T2="_ inches")','N',null,'Enter Thickness 2 if applicable (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',3,'LAYER_THICKNESS3','N','For three thicknesses only, Enter Depth: (T1="_ inches",T2="_ inches",T3="_inches")','N',null,'Enter Thickness 3 if applicable (inches)','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',3,'BACKING_BAR_INSTALLED','N','If type is "SHEET", Verify backing bar is installed','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',4,'RIGID_BOARD_INSTALLED','N','If type is "BEAD", Verify rigid board installation','N',null,'Verify rigid board installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',5,'PANEL_SURVEILLANCE_PERFORMED','N','If type is "BEAD", Verify panel surveillance was performed','N','{
  "defaultValue": "NA"
}','Verify panel surveillance was performed','DROPDOWN','NA, YES, NO','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',6,'LAST_LAYER_CHAMFERED','N','If "BACKING_BAR_INSTALLED" was N, Verify last layer was chamfered in way of unprotected corner welds (backing bar not required)','N','{
  "parentOQE": "BACKING_BAR_INSTALLED",
  "defaultValue": "NA"
}','Verify last layer was chamfered in way of unprotected corner welds','DROPDOWN','NA, YES, NO','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY LAYER',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCE',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY CHECK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY CHECK',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCE',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY CHECK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCI',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','NQCE',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('POLY','PLY PRE',11,'DEPTH_SAT_FOR_POLY','Y','Is Depth SAT for Poly? Y/N','N',null,'Is Depth SAT for Poly? ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB RTI',2,'SHEET_FAB_RTI','Y','Verify Lead Sheet FAB Ready to Inspect','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify Lead Sheet FAB Ready to Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB RTI',1,'NUMBER_OF_LAYERS','Y','Number of Layers','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Number of Layers','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',2,'ID_STAMP_CORRECT','Y',null,'N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
,
"allowNo": false
,
 "superUserOverride": true
}','ID Stamp Is Correct','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',3,'SURFACE_VT_PASS','Y',null,'N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
,
"allowNo": false
,
 "superUserOverride": true
}','Surface VT Passed','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',4,'THICKNESS','Y','Thickness','N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION",
  "allowZero": false,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}
','Layer Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',6,'LEAD_GRADE','Y',null,'N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["Other"]
    },
    "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
}','Lead Grade','DROPDOWN','Grade D,Other','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',7,'NDT_USED','Y','NDT Used','N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
}','NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','QA NQC REVIEW',1,'VERIFY_LEAD_INSTALL','Y',null,'N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify Lead Panel Installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP SCRIBE LINE INSP',1,'VERIFY_SCRIBE_LINE','Y','Verify Scribe Line','N','{
"allowNo": false
,
 "superUserOverride": true
}','Verify Scribe Line','DROPDOWN','NA,YES,NO','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP SCRIBE LINE INSP',2,'SCRIBE_LINE','Y','Scribe Line','N',null,'Scribe Line','TEXTFIELD',null,'NONE',null,22);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','ROASSIGN',1,'BADGE_NUMBER1','Y','Badge Number 1','N','{
"disableForCorrective": true
}','Badge Number 1','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','ROASSIGN',2,'BADGE_NUMBER2','N','Badge Number 2','N','{
"disableForCorrective": true
}','Badge Number 2','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','ROASSIGN',3,'BADGE_NUMBER3','N','Badge Number 3','N','{
"disableForCorrective": true
}','Badge Number 3','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','ROASSIGN',4,'POSITION','Y','Position','N','{
"disableForCorrective": true
}','Position','DROPDOWN','Flat, Vertical, Horizontal, Overhead','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','ROASSIGN',5,'PROCEDURE','Y','Procedure','N','{
"disableForCorrective": true
}','Procedure','DROPDOWN','LO14 (for Manual Ladle), LO15 (for Manual Torch)','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP TRADE RTI',1,'VERIFY_PIP_RTI','Y','Verify PIP Lead Ready To Inspect','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Verify PIP Lead Ready To Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',1,'NDT_USED','Y','NDT Used','N',null,'NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',2,'PIP_GAP_ACCEPTABLE','Y','PIP Gap Acceptable','N','{
"allowNo": false
,
 "superUserOverride": true
}','PIP Gap Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',3,'THICKNESS','Y','Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',8,'ID_STAMP','Y','ID Stamp','N','{
"allowNo": false
,
 "superUserOverride": true
}','ID Stamp','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',9,'SURFACE_VISUAL','Y','Surface Visual','N','{
"allowNo": false
,
 "superUserOverride": true
}','Surface Visual','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP IV INSP',1,'NDT_USED','Y','NDT Used','N','{
  "attributeGroups": [
{
      "values": ["IV"],
      "action": "ENABLE",
      "childOQES": ["IPV_INSP_SAT"]
    }
  ]
}','NDT Used','DROPDOWN','IV','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',2,'FULL_BOND','Y','Full Bond','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": "NO"
}','Full Bond','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',3,'UT_MACHINE_NO','Y','UT Machine No','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','UT Machine No','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',4,'CPLT','Y','CPLT','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','CPLT','TEXTFIELD',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',5,'TRANDUC_NO','Y','Tranduc No','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','Tranduc No','TEXTFIELD',null,'NONE',null,9);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',6,'MHZ','Y','MHZ','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
,
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Megahertz','NUMBER',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',7,'TRANSDUCER_SIZE','Y','Transducer Size','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
,
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Transducer Size','NUMBER',null,'NONE',null,7);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND RTI',1,'SHIM_INSTALLED','Y','Shim Installed','N',null,'Shim Installed','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND RTI',2,'NUMBER_OF_LAYERS','Y','Number of Layers','N',null,'Number of Layers','DISPLAY',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',2,'ID_STM','Y','ID STM','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','ID STM','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',3,'IN_STM','Y','IN STM','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','IN STM','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',4,'SF_VIS','Y','SF VIS','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','SF VIS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',5,'ST_PRS','Y','ST PRS','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','ST PRS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',6,'FIT','Y','FIT','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','FIT','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',7,'THICKNESS','Y','Thickness','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
,
  "allowZero": false,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',9,'FLATNS','Y','FLATNS','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','FLATNS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',10,'NDT_USED','Y','NDT Used','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
}','NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',11,'INSP_OF_SHIM','N','Inspection of Shim','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["YES"]
    },
    "collectionParent": "SHT_LAND_VT_COLLECTION"
}','Inspection of Shim','DROPDOWN','NA, YES, NO','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',12,'LEAD_GRADE','Y','Lead Grade','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["Other"]
    },
    "collectionParent": "SHT_LAND_VT_COLLECTION"
}','Lead Grade','DROPDOWN','Grade D, Grade C, Other','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','QA NQC REVIEW',1,'VERIFY_LEAD_PAN_INSTALL','Y','Verify Lead Panel Installation','N','{
"allowNo": false
,
 "superUserOverride": true
}','Verify Lead Panel Installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',1,'SHT_LAND_VT_COLLECTION','N','Parent Collection OQE For SHT LAND VT INSP','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','ROASSIGN',5,'PROCEDURE','Y','Procedure','N','{
"disableForCorrective": true
}','Procedure','DROPDOWN','LO11 (for Lead Strip Caulked)','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','ROASSIGN',4,'POSITION','Y','Position','N','{
"disableForCorrective": true
}','Position','DROPDOWN','Flat, Vertical, Horizontal, Overhead','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','ROASSIGN',3,'BADGE_NUMBER3','N','Badge Number 3','N','{
"disableForCorrective": true
}','Badge Number 3','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','ROASSIGN',2,'BADGE_NUMBER2','N','Badge Number 2','N','{
"disableForCorrective": true
}','Badge Number 2','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','ROASSIGN',1,'BADGE_NUMBER1','Y','Badge Number 1','N','{
"disableForCorrective": true
}','Badge Number 1','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS NQI FA',1,'CLNS','Y','CLNS','N',null,'CLNS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS NQI FA',2,'PRES','Y','PRES','N',null,'PRES','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS NQI FA',3,'DIMS','Y','DIMS','N',null,'DIMS','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS NQI FA',4,'FLTN','Y','FLTN','N',null,'FLTN','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS RTI',1,'READY_TO_INSPECT','Y','Ready To Inspect','N','{
"allowNo": false
,
 "superUserOverride": true
}','Ready To Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS VT INSP',1,'SRF_VIS','Y','SRF Vis','N',null,'SRF Vis','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS VT INSP',2,'VIS_GAP','Y','Vis Gap','N',null,'Vis Gap','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS VT INSP',3,'THICKNESS','Y','Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS VT INSP',5,'NDT_USED','Y','NDT Used','N','{
  "attributeGroups": [
    {
      "values": ["IV"],
      "action": "ENABLE",
      "childOQES": ["IPV_INSP_SAT"]
    }
  ]
}','NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','QA NQC REVIEW',1,'VERIFY_LEAD_CAULK_INSTALL','Y','Verify Lead Caulk Joint Installation','N','{
"allowNo": false
,
 "superUserOverride": true
}','Verify Lead Caulk Joint Installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',1,'SRF_VIS','Y','SRF Vis','N',null,'SRF Vis','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',2,'VIS_GAP','Y','Vis Gap','N',null,'Vis Gap','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',3,'THICKNESS','Y','Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',5,'NDT_USED','Y','NDT Used','N',null,'NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','QA NQC REVIEW',1,'VERIFY_LEAD_FIT_INSTALL','Y','Verify Lead Fit Joint Installation','N','{
"allowNo": false
,
 "superUserOverride": true
}','Verify Lead Fit Joint Installation','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG RTI',1,'READY_TO_INSPECT','Y','Ready to Inspect','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Ready to Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP IV INSP',2,'IPV_INSP_SAT','Y','In Process Visual Insp Sat ','N','{
  "parentOQE": "NDT_USED"
,
"defaultValue": "NO"

,
"allowNo": false
,
 "superUserOverride": true
}
','In Process Visual Insp Sat ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',2,'R/B','Y','Retainer Bar','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "specialRules": [
    {
      "secondaryIDNot": ["C4"],
      "action": "DISABLE"
    }
  ]
}','Retainer Bar','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',3,'GAP','Y','< .03 Gap','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',4,'FIT_GAP','Y','Fit Gap','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "specialRules": [
    {
      "secondaryIDNot": ["F4"],
      "action": "DISABLE"
    }
  ]
}','Fit Gap','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',6,'VIS_UNBD','Y','Visual Unbond','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',7,'UNBD_LGT','Y','UNBD LGT','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "parentOQE": "VIS_UNBD",
  "defaultValue": "0.000"
}','UNBD LGT','NUMBER',null,'NONE','DECIMAL',7);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',8,'PERCENT_UNBD','Y','Percent UNBD','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
,
  "parentOQE": "VIS_UNBD",
  "defaultValue": "0"
}','Percent UNBD','NUMBER',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',9,'NDT_USED','Y','NDT Used','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
}','NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',10,'FINAL_INSP_DMG','Y','Final Inspection of Damage To Lead Panel Surface','N','{
  "collectionParent": "FINAL_DMG_VT_COLLECTION"
}','Final Inspection of Damage To Lead Panel Surface','BOOLEAN','(null)','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','QA NQC REVIEW',1,'REVIEWED_NQC','Y','Reviewed by NQC?','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Reviewed by NQC?','BOOLEAN','(null)','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',1,'FINAL_DMG_VT_COLLECTION','N','Parent Collection OQE For FINAL DMG VT INSP','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',7,'IPV_INSP_SAT','Y','In Process Visual Insp Sat ','N','{
  "parentOQE": "NDT_USED_EX_INSP"
,
   "defaultValue": "NO"

,
"allowNo": false
,
 "superUserOverride": true
}','In Process Visual Insp Sat ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB RTI',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB RTI',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB RTI',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','QA NQC REVIEW',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','QA NQC REVIEW',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','QA NQC REVIEW',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP SCRIBE LINE INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP SCRIBE LINE INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP SCRIBE LINE INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','ROASSIGN',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','ROASSIGN',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','ROASSIGN',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP TRADE RTI',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP TRADE RTI',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP TRADE RTI',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND RTI',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND RTI',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND RTI',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','QA NQC REVIEW',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','QA NQC REVIEW',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','QA NQC REVIEW',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS NQI FA',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS NQI FA',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS NQI FA',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','ROASSIGN',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','ROASSIGN',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','ROASSIGN',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS RTI',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS RTI',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS RTI',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS VT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS VT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS VT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','QA NQC REVIEW',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','QA NQC REVIEW',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','QA NQC REVIEW',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','QA NQC REVIEW',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','QA NQC REVIEW',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','QA NQC REVIEW',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG RTI',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG RTI',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG RTI',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','QA NQC REVIEW',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','QA NQC REVIEW',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','QA NQC REVIEW',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',1,'SHEET_FAB_VT_INSP_COLLECTION','N','Parent Collection OQE For SHEET FAB VT INSP','N','{
  "collectionMembers": [
    "ID_STAMP_CORRECT",
    "SURFACE_VT_PASS",
    "THICKNESS",
    "THICKNESS_ACCEPTABLE",
    "LEAD_GRADE",
    "NDT_USED"
  ]
}','SHEET FAB VT INSP LAYER','COLLECTION',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','ROASSIGN',1,'BADGE_NUMBER1','Y','Badge Number 1','N','{
"disableForCorrective": true
}','Badge Number 1','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','ROASSIGN',2,'BADGE_NUMBER2','N','Badge Number 2','N','{
"disableForCorrective": true
}','Badge Number 2','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','ROASSIGN',3,'BADGE_NUMBER3','N','Badge Number 3','N','{
"disableForCorrective": true
}','Badge Number 3','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','ROASSIGN',4,'POSITION','Y','Position','N','{
"disableForCorrective": true
}','Position','DROPDOWN','Flat, Vertical, Horizontal, Overhead','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','ROASSIGN',5,'PROCEDURE','Y','Procedure','N','{
"disableForCorrective": true
}','Procedure','DROPDOWN','LO15 (for Manual Torch)','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','ROASSIGN',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','ROASSIGN',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','ROASSIGN',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS TFA',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS TFA',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS TFA',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS RTI',101,'KICKREASON1','N','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS RTI',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS RTI',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS IV INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS IV INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS IV INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','QA NQC REVIEW',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','QA NQC REVIEW',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','QA NQC REVIEW',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','QA NQC REVIEW',1,'REVIEWED_BY_NQC','Y','Reviewed by NQC?','N','{
"allowNo": false
,
 "superUserOverride": true
}','Reviewed by NQC?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP UT INSP',1,'NDT_USED','Y','NDT Used','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP IV INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP IV INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP IV INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS TFA',1,'TINNING','Y','Tinning','N',null,'Tinning','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS TFA',2,'CLNS','Y','Cleanliness','N',null,'Cleanliness','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS TFA',3,'DIMS','Y','Dimensions','N',null,'Dimensions','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS TFA',4,'TRADE_ACCEPT','Y','Trade Accept','N',null,'Trade Accept','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS RTI',1,'JOINT_READY','Y','Joint Ready For Inspection','N','{
"allowNo": false
,
 "superUserOverride": true
}','Joint Ready For Inspection','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP SCRIBE LINE INSP',3,'REF_LINE','Y','Ref Line','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Ref Line','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP SCRIBE LINE INSP',5,'STRUCTURAL_BOW','Y','Amount of Structural Bow','N',null,'Amount of Structural Bow','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP SCRIBE LINE INSP',4,'WIDTH_OF_PANEL','Y','Width of the Panel','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Width of the Panel','NUMBER',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND RTI',3,'READY_TO_INSPECT','Y','Ready to Inspect','N','{
  "allowNo": false
,
  "superUserOverride": false
}','Ready to Inspect','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',6,'NDT_USED_EX_INSP','Y','NDT Used When Exclusion Inspection Exists','N','{
  "attributeGroups": [
    {
      "values": ["IV"],
      "action": "ENABLE",
      "childOQES": ["IPV_INSP_SAT"]
    }
  ]
}','NDT Used','DROPDOWN','IV','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS IV INSP',1,'NDT_USED','Y','NDT Used','N','{
  "attributeGroups": [
{
      "values": ["IV"],
      "action": "ENABLE",
      "childOQES": ["IPV_INSP_SAT"]
    }
  ]
}','NDT Used','DROPDOWN','IV','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS IV INSP',2,'IPV_INSP_SAT','Y','In Process Visual Insp Sat','N','{
  "parentOQE": "NDT_USED"
,
"defaultValue": "NO"

,
"allowNo": false
,
 "superUserOverride": true
}','In Process Visual Insp Sat ','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',1,'NDT_USED','Y','NDT Used','N',null,'NDT Used','DROPDOWN','VT','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',2,'PIP_GAP_ACCEPTABLE','Y','PIP Gap Acceptable','N','{
"allowNo": false
,
 "superUserOverride": true
}','PIP Gap Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',3,'THICKNESS','Y','Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',5,'ID_STAMP','Y','ID Stamp','N','{
"allowNo": false
,
 "superUserOverride": true
}','ID Stamp','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',6,'SURFACE_VISUAL','Y','Surface Visual','N','{
"allowNo": false
,
 "superUserOverride": true
}','Surface Visual','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',1,'NDT_USED','Y','NDT Used','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',2,'SIDE_BOND','Y','Side Bond','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": "NO"
}','Side Bond','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',4,'UT_MACHINE_NO','Y','UT Machine No','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','UT Machine No','TEXTFIELD',null,'NONE',null,6);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',5,'CPLT','Y','CPLT','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','CPLT','TEXTFIELD',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',6,'TRANDUC_NO','Y','Tranduc No','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','Tranduc No','TEXTFIELD',null,'NONE',null,9);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',7,'MHZ','Y','MHZ','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
}','Megahertz','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',8,'TRANSDUCER_SIZE','Y','Transducer Size','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": ""
,
  "allowZero": false,
  "maxCharsBeforeDecimal": 3,
  "maxCharsAfterDecimal":3,
  "allowNegative": false
}','Transducer Size','NUMBER',null,'NONE',null,7);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','01 - Incorrect Drawing Number, 02 - Incorrect Drawing/EN/ER Revision, 03 - Form Not Legible, 04 - Overwrites, 05 - Pen and Ink Changes, 06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 40 - MT Defect Report Initiated, 41 - ET Indication - MT Required','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',4,'THICKNESS_ACCEPTABLE','Y','Thickness Acceptable','N','{
"allowNo": false
,
 "superUserOverride": false
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF1','SHEET FAB VT INSP',5,'THICKNESS_ACCEPTABLE','Y','Thickness Acceptable','N','{
  "collectionParent": "SHEET_FAB_VT_INSP_COLLECTION"
,
"allowNo": false
,
  "superUserOverride": false
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL3','SHT LAND VT INSP',8,'THICKNESS_ACCEPTABLE','Y','Thickness Acceptable','N','{
  "collectionParent": "SHT_LAND_VT_COLLECTION"
,
"allowNo": false
,
 "superUserOverride": false

}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADF4','CAULK JS VT INSP',4,'THICKNESS_ACCEPTABLE','Y','Thickness Acceptable','N','{
"allowNo": false
,
 "superUserOverride": false
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADC4','CAULK JS VT INSP',4,'THICKNESS_ACCEPTABLE','Y','Thickness Acceptable','N','{
"allowNo": false
,
 "superUserOverride": false
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS VT INSP',4,'THICKNESS_ACCEPTABLE','Y','Thickness Acceptable','N','{
"allowNo": false
,
 "superUserOverride": true
}','Thickness Acceptable','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADB4','BURN JS UT INSP',3,'ROOT_BOND','Y','Root Bond','N','{
  "parentOQE": "NDT_USED"
,
   "defaultValue": "NO"
}','Root Bond','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',5,'MIN_THICKNESS','Y','Min Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Min Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',6,'MAX_THICKNESS','Y','Max Thickness','N','{
  "allowZero": false
,
  "maxCharsBeforeDecimal": 2,
  "maxCharsAfterDecimal":4,
  "allowNegative": false
}','Max Thickness','NUMBER',null,'NONE',null,8);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADP1','PIP VT INSP',7,'LEAD_GRADE','Y','Lead Grade','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["Other"]
    }
}','Lead Grade','DROPDOWN','Grade D,
Grade C,
Other','NONE',null,10);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('LEADL6','FINAL DMG VT INSP',5,'FIT_GAP_PER_DRAWING','Y','Fit Gap Per Drawing','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','GRADE A',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT KICK REWORK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','BUDDY CHECK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','BUDDY CHECK',2,'LINEAR_POSITION','Y','Verify Linear Position or NA','N',null,'Verify Linear Position','DROPDOWN','SAT, NA','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',4,'LOCATION','Y','Fit Location: Groton/QP/NNS/Other','N',null,'Fit Location','DROPDOWN','GROTON,QP,NNS','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',7,'MOTHERHOOD_REV','Y',null,'N',null,'Motherhood Rev','TEXTFIELD',null,'NONE',null,2);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',2,'NEW_MATERIAL_MEMBER1','Y',null,'N',null,'Is this new material for member 1? (NA if not previously tacked or welded)','DROPDOWN','NA, YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',4,'NEW_MATERIAL_MEMBER2','Y',null,'N',null,'Is this new material for member 2? (NA if not previously tacked or welded)','DROPDOWN','NA, YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PRE-TACK INSP',2,'PLUG_REMOVED','N','If plug used in previous step ask if it has been removed.  Enter Serial Number of plug.','N',null,'Was a plug used and has it been removed?  Enter Serial Number if yes.','BOOLEAN_SINGLE_ENTRY',null,'NONE',null,20);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',1,'PLUG_SERIAL_NUMBER','N','Lanyard Plug OQE','N',null,'Plug Serial Number','BOOLEAN_SINGLE_ENTRY',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',3,'PRE_HEAT_1','Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','NUMBER',null,'INTEGER',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',4,'PRE_HEAT_1','Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',3,'PRE_HEAT_1','Y','Pre-heat Member 1 Temperature','N',null,'Pre-heat Member 1','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',4,'PRE_HEAT_2','N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',5,'PRE_HEAT_2','N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',4,'PRE_HEAT_2','N','Pre-heat Member 2 Temperature','N',null,'Pre-heat Member 2','NUMBER',null,'INTEGER',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','BUDDY CHECK',1,'ROLL_ANGLE','Y','Verify Roll Angle or NA','N',null,'Verify Roll Angle','DROPDOWN','SAT, NA','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',5,'SHIP_SHOP','Y','Select SHIP JOINT or SHOP JOINT.  If ship then frame, comp, lvl, clock oqe is required.','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',1,'TECH_SHEET','Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',1,'TECH_SHEET','Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',1,'TECH_SHEET','Y',null,'N',null,'Technique Sheet','TEXTFIELD',null,'NONE',null,13);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',2,'TECH_SHEET_REV','Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',2,'TECH_SHEET_REV','Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',2,'TECH_SHEET_REV','Y',null,'N',null,'Technique Sheet Rev','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','BUDDY CHECK',3,'VALVE_FLOW','Y','Verify Valve Flow or NA','N',null,'Verify Valve Flow','DROPDOWN','SAT, NA','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',7,'WEI_NUMBER','N',null,'N',null,'WEI number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',2,'WEI_NUMBER','N','Welding Engineering Instruction, Block 29: Enter the applicable WEI number. Leave blank if there are no applicable WEIs.','N',null,'WEI Number','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',8,'WELDER_COUNT','Y',null,'N',null,'Welder Count','TEXTFIELD',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT KICK REWORK',1,'WELDING_REQUIRED','Y','Welding Required Question','N','{
 "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["5XVT_EXCAVATION"]
    }
  ]
}','Is more welding required?','BOOLEAN','{
 "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["5XVT_EXCAVATION"]
    }
  ]
}','WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','BUDDY CHECK',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',102,'KICKREASON2','N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','POST TACK INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',102,'KICKREASON2','N','Kick Reason One','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','POST TACK INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PRE-TACK INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',11,'FILLERS_COLLECTION','N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',10,'FILLERS_COLLECTION','N','List of Filler MICs, Material Types, and Material Sizes','N',null,null,'COLLECTION',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',11,'FILLER_MATERIAL_SIZE','Y',null,'N',null,'Filler Material Size','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',10,'FILLER_MATERIAL_TYPE','Y',null,'N',null,'Filler Material Type','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',9,'FILLER_MIC','Y',null,'N',null,'Filler MIC','HEATNUMBERS_DROPDOWN',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',6,'FRAME_COMP_LVL_CLOCK','Y','Enter the following:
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PRE-TACK INSP',1,'GRADE_A','Y','Grade A is a required oqe that dictates to the state transition table whether we go to GRADE A Routing or Pre-Tack-Inspection Routing on sign.','N',null,'Is Grade A inspection required?','BOOLEAN',null,'GRADE_A_TRUE',null,1);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',6,'INTERPASS_1','Y',null,'N',null,'Interpass 1','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',5,'INTERPASS_1','Y',null,'N',null,'Interpass 1','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',5,'INTERPASS_1','Y',null,'N',null,'Interpass 1','NUMBER',null,'INTEGER',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',7,'INTERPASS_2','N',null,'N',null,'Interpass 2','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',6,'INTERPASS_2','N',null,'N',null,'Interpass 2','NUMBER',null,'NONE','INTEGER',3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',6,'INTERPASS_2','N',null,'N',null,'Interpass 2','NUMBER',null,'INTEGER',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',1,'IS_THIS_REFIT','Y','Confirm with the fitter that this is truly a Refit of existing material scenario.','N',null,'Joint Previously Tacked or Welded?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PRE-TACK INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT KICK REWORK',2,'5XVT_EXCAVATION','Y','5X VT Excavation Question','N','{
  "parentOQE": "WELDING_REQUIRED",
  "defaultValue": "NO"
}','If more welding required, has 5XVT of excavation been performed?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',3,'5X_VT_PERF_MEMBER1','Y',null,'N',null,'Was 5XVT performed for member 1? (NA if not previously tacked or welded)','DROPDOWN','NA, YES','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',5,'5X_VT_PERF_MEMBER2','Y',null,'N',null,'Was 5XVT performed for member 2? (NA if not previously tacked or welded)','DROPDOWN','NA, YES','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',7,'ACTUAL_DIMENSION','N','On Paper Card this is normally entered in the comments section.  

When the reference line on the fitting of a refit joint is other than a 1/2? from the socket face, enter the actual dimension.

When valves are received with the internals removed, enter ?internals removed.? The purpose of this notation is to inform the welders that controlled heat input welding may be required if the valve internals have NOT been removed. Validation of this entry (or lack of entry) by QA Records is not required.

For Inconel 625 pipe-to-fitting joints that have been counterbored and require radiography, measure each counterbored item and enter the minimum measured thickness. Vibroetch the minimum measured thickness on the pipe or fitting that was counterbored.
NOTE For HII-NNS tie-in weld joints, see Policy section 2.R.','N',null,'Actual Dimension of Socket Ref Line (if not equal to 1/2)','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',3,'ACTUAL_WALL_THICK','Y','WALL DMT, Block 8: Enter the design material thickness, such as 00.120. When the drawing requires that material thickness be measured at fitup (e.g., joint is fitting to fitting), enter 00.000.','N',null,'Actual Wall Thickness','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','POST TACK INSP',1,'BUDDY_CHECK_REQUIRED','Y','Buddy Check is a required oqe that dictates to the state transition table whether we go to Buddy Check Routing on sign','N',null,'Is Buddy Check required?','BOOLEAN',null,'BUDDY_CHECK_REQUIRED',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','GRADE A',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','BUDDY CHECK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','POST TACK INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT KICK REWORK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT KICK REWORK',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PRE-TACK INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','GRADE A',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',8,'PART_1_MIC','N','Record Part 1 MIC #','N',null,'Record Part 1 MIC #','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',11,'PART_2_MIC','N','Record Part 2 MIC #','N',null,'Record Part 2 MIC #','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',14,'INTERNALS_REMOVED','N','Were Internals Removed?','N',null,'Were Internals Removed?','DROPDOWN','N/A, Y, N','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',1,'INSERT_MIC','Y','When a consumable insert is used, enter the T/N number in the TACK row.
','N',null,'Insert MIC Number','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',2,'INSERT_MATERIAL_TYPE','Y','When a consumable insert is used, enter the material type in the TACK row.','N',null,'Insert Material Type','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',3,'INSERT_SIZE','Y','When a consumable insert is used, enter the core size of the insert in the TACK row.','N',null,'Insert Size','TEXTFIELD',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',8,'CONS_INS_COMPATIBLE','N','If joint type is WB, ask if Consumable Insert is compatible','N',null,'Is Consumable Insert Compatible?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',9,'WELD_PROCESS','Y','Record Weld Process','N','{
  "attributeGroups": [
    {
      "values": ["SAW"],
      "action": "ENABLE",
      "childOQES": ["FLUX_LOT"]
    }
  ]
}','Weld Process','DROPDOWN_ENTRY','GTA, GTA  A, GTA  M, GTAHSM, GTAHWA, GTAP A, GTAP M, SAW  A, SAW  M, SMA','NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',3,'PENETRANT_DEV_MAN','Y','OTHER Penetrant Developer Manufacturer selection requires a comment with authorizing document to be entered.','N','{
    "commentReqs": {
        "type": "SELECT",
        "values": ["OTHER"]
    }
,
   "defaultValue":"SHERWIN DUBL-CHEK DP-50"
}','Penetrant Developer Manufacturer','DROPDOWN','SHERWIN DUBL-CHEK DP-50, OTHER','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',4,'EVAL_METHOD_USED','N','10% Evaluation Method Used?','N',null,'10% Evaluation Method Used?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',10,'FLUX_LOT','Y','Flux Lot','N','{
 "parentOQE": "WELD_PROCESS",
 "defaultValue": ""
}','Flux Lot','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',8,'CONS_INS_COMPATIBLE','N','If joint type is WB, ask if Consumable Insert is compatible','N',null,'Is Consumable Insert Compatible?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',9,'WELD_PROCESS','Y','Record Weld Process','N',null,'Weld Process','DROPDOWN_ENTRY','GTA, GTA  A, GTA  M, GTAHSM, GTAHWA, GTAP A, GTAP M, SAW  A, SAW  M, SMA','NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',14,'VERIFY_FILLER_COMPAT','N','Filler Compatible?','N',null,'Filler Compatible?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',15,'WELD_PROCESS','Y','Record Weld Process','N','{
  "attributeGroups": [
    {
      "values": ["SAW"],
      "action": "ENABLE",
      "childOQES": ["FLUX_LOT"]
    }
  ]
}','Weld Process','DROPDOWN_ENTRY','GTA, GTA  A, GTA  M, GTAHSM, GTAHWA, GTAP A, GTAP M, SAW  A, SAW  M, SMA','NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',16,'FLUX_LOT','Y','Flux Lot','N','{
  "parentOQE": "WELD_PROCESS",
  "defaultValue": ""
}','Flux Lot','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',3,'PENETRANT_DEV_MAN','Y','OTHER Penetrant Developer Manufacturer selection requires a comment with authorizing document to be entered.','N',null,'Penetrant Developer Manufacturer','DROPDOWN','SHERWIN DUBL-CHEK DP-50, OTHER','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',4,'EVAL_METHOD_USED','Y','10% Evaluation Method Used?','N',null,'10% Evaluation Method Used?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT KICK REWORK',1,'WELDING_REQUIRED_EXC','Y','Welding Required After Excavation Question','N',null,'Is additional welding required after excavation?','BOOLEAN',null,'WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT KICK REWORK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT KICK REWORK',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT KICK REWORK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',2,'ID_OK','Y','OQE ID OK','N',null,'Final NDT ID OK?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',3,'FINAL_ID_ACCESSIBILE','Y','Final ID Accessible? (0-100)','N',null,'Final ID Accessible? (0-100)','BOOLEAN_SINGLE_ENTRY',null,'NONE',null,3);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',4,'HEAT_TREATED','Y','Heat Treated/Stress relieved?','N',null,'Heat Treated/Stress relieved?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',5,'CRYOGENIC_MATERIAL','Y','Cryogenic Material?','N',null,'Cryogenic Material?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',6,'ACCESSIBLE_FOR_PT','N','Perform PT in lieu of RT?','N','{
  "disableForCorrective": true,
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["RT_REPAIR_20_MIN"]
    }
  ]
,
  "defaultValue": "NO"
}
','Perform PT in lieu of RT?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',7,'RT_REPAIR_20_MIN','N','Is this an RT repair < 3/16” excavation depth, or 20% Min Allowable Thickness?','N','{

  "parentOQE": "ACCESSIBLE_FOR_PT"
,
  "defaultValue": "NO"

}','Is this an RT repair < 3/16” excavation depth, or 20% Min Allowable Thickness?','BOOLEAN',null,'NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FVT KICK REWORK',1,'WELDING_REQUIRED','Y','Welding Required Question','N',null,'Is more welding required?','BOOLEAN',null,'WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FVT KICK REWORK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FVT KICK REWORK',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FVT KICK REWORK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT SHOOTER',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT SHOOTER',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT SHOOTER',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT SHOOTER',1,'NUM_STATIONS','Y','Number of stations','N',null,'Number of stations','NUMBER',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',4,'RT_DEGREE','Y','RT Degree','N',null,'RT Degree','DROPDOWN','60, 100, 360','NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',1,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',2,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',3,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',7,'EXPOSURE_SWE_DWE','Y','Exposure SWE DWE','N','{
  "parentOQE": "SHOT_QUAL_SAT"
}','Exposure SWE DWE','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',8,'FINAL_DISPOSITION','Y','Final Disposition','N','{
  "parentOQE": "SHOT_QUAL_SAT"
}','Final Disposition','DROPDOWN','A, R, V, B','NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',9,'DEFECT_CODE_1','N','Defect Code 1','N','{
  "parentOQE": "SHOT_QUAL_SAT"
}','Defect Code 1','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK 5XVT',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL PT MT INSP',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PT MT KICK REWORK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RECORDS REVIEW',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FILE RT FILM PACKS',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK 5XVT',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL PT MT INSP',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PT MT KICK REWORK',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RECORDS REVIEW',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FILE RT FILM PACKS',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK 5XVT',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL PT MT INSP',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PT MT KICK REWORK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RECORDS REVIEW',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FILE RT FILM PACKS',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',4,'RMR_NUM','N','Record RMR # (If Part is on Hold or Rejected)','N',null,'Record RMR # (If Part is on Hold or Rejected)','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',5,'NOT_RECORDED_MQS','N','Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','N',null,'Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',12,'FILLER_RMR_NUM','N','Record RMR # (If Part is on Hold or Rejected)','N',null,'Record RMR # (If Part is on Hold or Rejected)','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',14,'ATTACHMENT_COLLECTION','N','Add Attachment OQEs','N',null,'Wynn''s Attachments','ATTACHMENT',null,'NONE','1',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',9,'PART_1_RMR_NUM','N','Record RMR # (If Part 1 on Hold or Rejected)','N',null,'Record RMR # (If Part 1 on Hold or Rejected)','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',12,'PART_2_RMR_NUM','N','Record RMR # (If Part 2 on Hold or Rejected)','N',null,'Record RMR # (If Part 2 on Hold or Rejected)','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',10,'DEFECT_CODE_2','N','Defect Code 2','N','{
  "parentOQE": "SHOT_QUAL_SAT"
}','Defect Code 2','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',11,'DEFECT_CODE_3','N','Defect Code 3','N','{
  "parentOQE": "SHOT_QUAL_SAT"
}','Defect Code 3','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',12,'DEFECT_CODE_4','N','Defect Code 4','N','{
  "parentOQE": "SHOT_QUAL_SAT"
}','Defect Code 4','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',13,'DEFECT_CODE_5','N','Defect Code 5','N','{
  "parentOQE": "SHOT_QUAL_SAT"
}','Defect Code 5','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','GRADE A',1,'INSPECTION_SAT','Y','GRADE A Inspection SAT?','N',null,'GRADE A Inspection SAT?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',13,'FINAL_LAYER','Y','Is this the Final Weld Layer?','N',null,'Is this the Final Weld Layer?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',19,'FINAL_LAYER','Y','Is this the Final Weld Layer?','N','{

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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',20,'INT_INSPECTION','Y','Is an Intermediate Inspection Required?','N','{

  "parentOQE": "FINAL_LAYER"
,
  "defaultValue": "NO"

}','Is an Intermediate Inspection Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',10,'PART_1_NOT_RECORDED_MQS','N','(Part 1) Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','N',null,'(Part 1) Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',13,'PART_2_NOT_RECORDED_MQS','N','(Part 2) Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','N',null,'(Part 2) Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',13,'FILLER_NOT_RECORDED_MQS','N','Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','N',null,'Is this GFE/Navy Supply/MIL Strip/Vendor Material not recorded in MQS?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RECORDS REVIEW1',104,'KICKREASON4','N','Kick Reason Three','N',null,'Kick Dept 1','TEXTFIELD','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',5,'SHOT_QUAL_SAT','N','Is RT Shot Quality Sat?','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RECORDS REVIEW',1,'KICK_DEPT_1','Y','Kick Department One','N',null,'Kick Department One','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RECORDS REVIEW',2,'KICK_DEPT_2','Y','Kick Department Two','N',null,'Kick Department Two','TEXTFIELD',null,'NONE','KICKONLY',100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',14,'RT_STATIONS_COLLECTION','N','Parent Collection OQE For Stations','N','{
  "collectionMembers": [
    "STATION_NAME",
    "STATION_DISP"
  ]
,
  "collectionType":"JOINTS"
}',' ','COLLECTION',null,'NONE','SIGN_PARTIAL_KICK',5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',15,'STATION_NAME','Y','Station Name','N','{
  "collectionParent": "RT_STATIONS_COLLECTION"
}','Station Name','TEXTFIELD',null,'NONE','SIGN_PARTIAL_KICK',75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',16,'STATION_DISP','Y','Station Disposition','N','{
  "collectionParent": "RT_STATIONS_COLLECTION"
}','Station Disposition','DROPDOWN','A, R','NONE','SIGN_PARTIAL_KICK',null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',1,'NDT_TYPE','Y','Enter NDT Type','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',7,'ALLOWABLE_INDICATION_SAT','Y','Allowable Indications Satisfactory?','N','{
 "attributeGroups": [

    {

      "values": ["NO"],

      "action": "ENABLE",

      "childOQES": ["DEPTH_OF_EXCAVATION_DISP_B","REPAIR_WELDING_REQ_DISP_B"]

    }

  ],
  "defaultValue": "NO"
}','Allowable Indications Satisfactory?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',8,'DEPTH_OF_EXCAVATION','Y','Depth of Excavation ','N','{
  "parentOQE": "REMOVE_INDICATIONS",
  "defaultValue": ""
}','Depth of Excavation ','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',9,'DEPTH_OF_EXCAVATION_DISP_B','Y','Depth of Excavation','N','{
  "parentOQE": "ALLOWABLE_INDICATION_SAT",
  "defaultValue": ""
}','Depth of Excavation ','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',1,'NDT_PROCEDURE','Y','Record NDT Procedure','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL PT MT INSP',2,'NDT_PROCEDURE','Y','Record NDT Procedure','N','{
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
}','NDT Procedure','DROPDOWN_ENTRY','SSP 03.25-01, MDD-02763, MDD-02281','NONE',null,30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',2,'NDT_PROCEDURE','Y','Record NDT Procedure.  ','N','{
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
}','NDT Procedure','DROPDOWN_ENTRY','SSP 03.25-01, MDD-02763, MDD-02281','NONE',null,30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',2,'NDT_PROCEDURE','Y','Record NDT Procedure.  ','N','{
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
}','NDT Procedure','DROPDOWN_ENTRY','SSP 03.25-01, MDD-02763, MDD-02281','NONE',null,30);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',6,'NDT_PROCEDURE','Y','Record NDT Procedure.  ','N','{
    "commentReqs": {
        "type": "ENTRY"
    },
    "parentOQE": "SHOT_QUAL_SAT"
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',1,'NDT_TYPE','Y','Enter NDT Type','N','{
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
}','NDT Type','DROPDOWN','MT, PT, 5X, NA','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL PT MT INSP',1,'NDT_TYPE','Y','Enter NDT Type','N','{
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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',1,'WELDING_ENGINEERING_REQUIRED','Y','Is Welding Engineering Input Required?','N',null,'Is Welding Engineering Input Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',2,'BLEND_REQUIRED','Y','Is Blend Required?','N','{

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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',3,'BLEND_COMPLETE','Y','Is Blend Complete?','N','{
  "parentOQE": "BLEND_REQUIRED",
  "defaultValue": "NO"
}','Is Blend Complete?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',4,'REMOVE_INDICATIONS','Y','Remove Indications?','N','{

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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',5,'BASE_MAT_INDICATION_NOT_FOUND','Y','Base Material Indications Not Found? ','N','{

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
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',6,'BASE_MAT_INDICATION_WZ','Y','Is the Base Material Indication Inside of The Weld Zone?','N','{
  "parentOQE": "BASE_MAT_INDICATION_NOT_FOUND",
  "defaultValue": ""
}','Is the Base Material Indication Inside of The Weld Zone?','DROPDOWN','Inside, Outside, Both','NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',10,'REPAIR_WELDING_REQ','Y','Is Repair Welding Required?','N','{
  "parentOQE": "REMOVE_INDICATIONS",
  "defaultValue": "NO"
}','Is Repair Welding Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',11,'REPAIR_WELDING_REQ_DISP_B','Y','Depth of Excavation','N','{
  "parentOQE": "ALLOWABLE_INDICATION_SAT",
  "defaultValue": "NO"
}','Is Repair Welding Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',12,'ADDT_WELDING_REQ','Y','Is Additional Welding Required?','N','{
  "parentOQE": "REMOVE_INDICATIONS",
  "defaultValue": "NO"
}','Is Additional Welding Required?','BOOLEAN',null,'NONE',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',101,'KICKREASON1','Y','Kick Reason One','N',null,'Kick Reason 1','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',102,'KICKREASON2','N','Kick Reason Two','N',null,'Kick Reason 2','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,100);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',103,'KICKREASON3','N','Kick Reason Three','N',null,'Kick Reason 3','DROPDOWN','06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications','NONE',null,105);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PT MT KICK REWORK',1,'WELDING_REQUIRED','Y','Welding Required Question','N','{

 "attributeGroups": [

    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["DEPTH_OF_EXCAVATION"]
    }
  ]
,
  "defaultValue": "NO"

}','Is more welding required?','BOOLEAN','{
 "attributeGroups": [
    {
      "values": ["YES"],
      "action": "ENABLE",
      "childOQES": ["5XVT_EXCAVATION"]
    }
  ]
}','WELDING_REQUIRED',null,5);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PT MT KICK REWORK',2,'DEPTH_OF_EXCAVATION','N','Depth of Excavation ','N','{
  "parentOQE": "WELDING_REQUIRED",
  "defaultValue": ""
}','Depth of Excavation ','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',15,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FIT',16,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','PRE-TACK INSP',3,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','PRE-TACK INSP',4,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',12,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','BUDDY CHECK',5,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','BUDDY CHECK',4,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','POST TACK INSP',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',11,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','TACK',12,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','POST TACK INSP',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD ROOT',13,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',5,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT NDT',6,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',17,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','WELD INT OR FINAL',18,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',8,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL LAYER VT',9,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT SHOOTER',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT SHOOTER',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',17,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT VIEWER',18,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RECORDS REVIEW',3,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RECORDS REVIEW',4,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FILE RT FILM PACKS',1,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FILE RT FILM PACKS',2,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',6,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','REFIT',7,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PRE-TACK INSP',3,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PRE-TACK INSP',4,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT KICK REWORK',3,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','ROOT KICK REWORK',4,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',6,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','CONSUMABLE INSERT',7,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',13,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK REWORK',14,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK 5XVT',1,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','RT KICK 5XVT',2,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL PT MT INSP',3,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FINAL PT MT INSP',4,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PT MT KICK REWORK',3,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','PT MT KICK REWORK',4,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',5,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT LAYER INSPECTION',6,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT KICK REWORK',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','INT KICK REWORK',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FVT KICK REWORK',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','FVT KICK REWORK',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','GRADE A',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P1','GRADE A',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',7,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','REFIT',6,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',12,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FIT',13,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','GRADE A',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','GRADE A',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',12,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','TACK',13,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','POST TACK INSP',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','POST TACK INSP',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','BUDDY CHECK',4,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','BUDDY CHECK',5,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',12,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD ROOT',13,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT NDT',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT NDT',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',11,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','WELD INT OR FINAL',12,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',5,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','FINAL NDT',6,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','UNSAT CORRECTED',2,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','UNSAT CORRECTED',3,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT UNSAT CORRECTED',3,'WORK_PERFORMED_TODAY','Y','This signature requires that the user acknowledges that work was done today.  If No then date of work performed should be recorded.','N','{
  "attributeGroups": [
    {
      "values": ["NO"],
      "action": "ENABLE",
      "childOQES": ["WORK_PERFORMED_DATE"]
    }
  ]
,
  "defaultValue":""
}','Was Work Done Today?','DROPDOWN','YES, NO','NONE',null,null);
Insert into PPLSCPJ.ROUTING_TYPE_OQES (PROCESS_TYPE,ROUTING_TYPE,OQE_ORDER,OQE,OQE_REQUIRED,OQE_DETAILS,OQE_VALIDATION_REQUIRED,ADDITIONAL_REQUIREMENTS,OQE_DISPLAYNAME,DISPLAY_TYPE,DROPDOWN_LIST,CONDITION,DISPLAY_TYPE2,MAX_LENGTH) values ('P2','ROOT UNSAT CORRECTED',4,'WORK_PERFORMED_DATE','Y','Work performed date','N','{
  "parentOQE": "WORK_PERFORMED_TODAY",
  "defaultValue": ""
}      ','If work not performed today, enter date information.','TEXTFIELD',null,'NONE',null,75);
--------------------------------------------------------
--  DDL for Index ROUTING_TYPE_OQES_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "PPLSCPJ"."ROUTING_TYPE_OQES_PK" ON "PPLSCPJ"."ROUTING_TYPE_OQES" ("ROUTING_TYPE", "PROCESS_TYPE", "OQE") 
  PCTFREE 10 INITRANS 2 MAXTRANS 255 COMPUTE STATISTICS 
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM" ;
--------------------------------------------------------
--  Constraints for Table ROUTING_TYPE_OQES
--------------------------------------------------------

  ALTER TABLE "PPLSCPJ"."ROUTING_TYPE_OQES" MODIFY ("OQE" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ROUTING_TYPE_OQES" MODIFY ("OQE_ORDER" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ROUTING_TYPE_OQES" MODIFY ("ROUTING_TYPE" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ROUTING_TYPE_OQES" MODIFY ("PROCESS_TYPE" NOT NULL ENABLE);
  ALTER TABLE "PPLSCPJ"."ROUTING_TYPE_OQES" ADD CONSTRAINT "ROUTING_TYPE_OQES_PK" PRIMARY KEY ("ROUTING_TYPE", "PROCESS_TYPE", "OQE")
  USING INDEX PCTFREE 10 INITRANS 2 MAXTRANS 255 COMPUTE STATISTICS 
  STORAGE(INITIAL 65536 NEXT 1048576 MINEXTENTS 1 MAXEXTENTS 2147483645
  PCTINCREASE 0 FREELISTS 1 FREELIST GROUPS 1 BUFFER_POOL DEFAULT FLASH_CACHE DEFAULT CELL_FLASH_CACHE DEFAULT)
  TABLESPACE "SYSTEM"  ENABLE;
  ALTER TABLE "PPLSCPJ"."ROUTING_TYPE_OQES" MODIFY ("OQE_VALIDATION_REQUIRED" NOT NULL ENABLE);
