
-- The kick codes list from SSP 22.01 has been updated. I've attached the new list. Some of the new codes are rather long, I can help to reword them a bit if shorter is better.
--I've put a red line through everything that should be taken out (for every routing; these are specific to a paper record - 01, 02, 03, 04, 05 and 40). 
--For routings 18 and 19, we can use this list but also take out codes 36, 37, 39, and 41 (lined out in blue).
--The other word doc, QAR CPJ kick codes (MOBILE), is for routing 20 only.
-- Used for CGOLDM-2226 Update 3 different types of Kick Reason Lists for P1 NN drop

-- 1.  Red Kick Reason Removals only
UPDATE ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 36 - Incorrect Land, 37 - Incorrect Root Opening, 38 - Out of Flush, 39 - Incorrect Taper, 41 - ET Indication - MT Required, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications'
WHERE PROCESS_TYPE = 'P1' AND ROUTING_TYPE = 'WELD INT OR FINAL' AND OQE LIKE 'KICKREASON%';

-- 2. Red and Blue Removals
-- Applies to routing 19, PT MT KICK REWORK and 18 FINAL PT MT INSP ONLY
UPDATE ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '06 - Other (Specify), 07 - Cleaning Required, 20 - Not Welded, 21 - Weld Incomplete, 22 - Weld Size Not Per Drawing, 23 - Slag, 24 - Spatter, 25 - Undercut, 26 - Contour Grind, 27 - Toe-To-Toe Violation, 28 - Buttering, 29 - Porosity, 30 - Reentrant Angle, 31 - Arc Strikes, 32 - Separation, 33 - Gouges, 34 - Unacceptable NDT Indications Remain - Note 1, 35 - Paint on Weld, 38 - Out of Flush, 42 - Grooming Required for NDT Acceptance - Note 2, 43 - Indications removed PTR Granted/OK To Weld Note 3, 50 - Vendor make to buy product re-inspection only - Unacceptable NDT Indications'
WHERE PROCESS_TYPE = 'P1' AND ROUTING_TYPE = 'PT MT KICK REWORK' AND OQE LIKE 'KICKREASON%';
--WHERE PROCESS_TYPE = 'P1' AND ROUTING_TYPE = 'FINAL PT MT INSP' AND OQE LIKE 'KICKREASON%';



-- 3. QAR RECORDS REVIEW Routing only.  Just a list of kick reasons, no number code at the beginning.
UPDATE ROUTING_TYPE_OQES
SET DROPDOWN_LIST = 'CONTROL NUMBER,DATE,DOC,DRAWING REV,FWP REQUIRED,INCOMPLETE,INCORRECT,INSPECTION,MH REV,RESIGHT,SEQUENCE,TECH SHEET REV,TEMPS'
WHERE PROCESS_TYPE = 'P1' AND ROUTING_TYPE = 'RECORDS REVIEW' AND OQE LIKE 'KICKREASON%';


-- 4. P2 FIT Kick Reasons

UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Bevel angle UNSAT., 02 - Cleanliness not established/maintained., 03 - Connection to boss cannot be made/boss not ready., 04 - Consumable insert not correct., 05 - Contaminates are present., 06 - Counterbore depth UNSAT., 07 - Counterbore not complete., 08 - Diametric clearance is exceeded., 09 - Documentation not correct., 10 - Etchings are not legible., 11 - Fit-up gaps are UNSAT., 12 - Hydro oil not removed 6" beyond weld prep area., 13 - ''J'' bevel radius UNSAT., 14 - Joint member material type is incorrect., 15 - Machined/expanded counterbore taper/minimum radius UNSAT., 16 - MQS ID/MIC/material traceability not etched., 17 - Minimum wall thickness not etched., 18 - Pipe wall thickness difference is UNSAT., 19 - Reference line is missing., 20 - Root land thickness UNSAT., 21 - Scribe line is UNSAT., 22 - Weld prep area not cleaned., 23 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'FIT' AND OQE LIKE 'KICKREASON%';
--
---- 5. P2 GRADE A Kick Reasons
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Cleanliness not established/maintained., 02 - Weld prep area not cleaned., 03 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'GRADE A' AND OQE LIKE 'KICKREASON%';
--
---- 6. P2 TACK Kick Reasons
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Cleanliness not established/maintained., 02 - Consumable insert not correct., 03 - Contaminates are present., 04 - Documentation not correct., 05 - Etchings are not legible., 06 - Fit-up gaps are UNSAT., 07 - Hydro oil not removed 6" beyond weld prep area., 08 - Joint member material type is incorrect., 09 - MQS ID/MIC/material traceability not etched., 10 - Minimum wall thickness not etched., 11 - Reference line is missing., 12 - Scribe line is UNSAT., 13 - Weld prep area not cleaned., 14 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'TACK' AND OQE LIKE 'KICKREASON%';
--
---- 7. P2 BUDDY CHECK Kick Reasons
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Cleanliness not established/maintained., 02 - Consumable insert not correct., 03 - Contaminates are present., 04 - Documentation not correct., 05 - Etchings are not legible., 06 - Fit-up gaps are UNSAT., 07 - Hydro oil not removed 6" beyond weld prep area., 08 - Joint member material type is incorrect., 09 - Linear position UNSAT., 10 - MQS ID/MIC/material traceability not etched., 11 - Minimum wall thickness not etched., 12 - Reference line is missing., 13 - Scribe line is UNSAT., 14 - Valve flow UNSAT., 15 - Weld prep area not cleaned., 16 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'BUDDY CHECK' AND OQE LIKE 'KICKREASON%';
--
---- 8. P2 WELD ROOT LAYER Kick Reasons
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Buddy check not complete/UNSAT., 02 - Cleanliness not established/maintained., 03 - Contaminates are present., 04 - Documentation not correct., 05 - Etchings are not legible., 06 - Hydro oil not removed 6" beyond weld prep area., 07 - Joint member material type is incorrect., 08 - MQS ID/MIC/material traceability not etched., 09 - Minimum wall thickness not etched., 10 - Reference line is missing., 11 - Scribe line is UNSAT., 12 - Weld prep area not cleaned., 13 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'WELD ROOT LAYER' AND OQE LIKE 'KICKREASON%';
--
---- 9. P2 ROOT LAYER 5XVT Kick Reasons
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Arc strike(s)., 02 - Burn-through., 03 - Cleanliness not established/maintained., 04 - Crack(s)., 05 - Crater pit(s)., 06 - Documentation not correct., 07 - Etchings are not legible., 08 - Excessive oxidation., 09 - Improper re-entrant angle., 10 - Incomplete fusion., 11 - Joint member material type is incorrect., 12 - Linear indication(s)., 13 - MQS ID/MIC/material traceability not etched., 14 - Slag., 15 - Weld spatter., 16 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'ROOT LAYER 5XVT' AND OQE LIKE 'KICKREASON%';
--
---- 10. P2 WELD INTERMEDIATE OR FINAL LAYER Kick Reasons
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Cleanliness not established/maintained., 02 - Contaminates are present., 03 - Documentation not correct., 04 - Etchings are not legible., 05 - Joint member material type is incorrect., 06 - MQS ID/MIC/material traceability not etched., 07 - Reference line is missing., 08 - Scribe line is UNSAT., 09 - Weld prep area not cleaned., 10 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'WELD INTERMEDIATE OR FINAL LAYER' AND OQE LIKE 'KICKREASON%';
--
---- 11. P2 FINAL LAYER VT Kick Reasons
--
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Arc strikes., 02 - Burn through., 03 - Cast CuNi/NiCu linear indications UNSAT., 04 - Completeness., 05 - Corner-melt., 06 - Cracks., 07 - Crater pit(s)., 08 - Edge-melt., 09 - Gouges/grind marks/surface marks/surface roughness., 10 - Incomplete fusion., 11 - Joint offset., 12 - Melt-through., 13 - Oxidation., 14 - Paint., 15 - Potential hot cracking., 16 - Porosity., 17 - Re-entrant., 18 - Seal-off and wrap-around., 19 - Shape of the weld face., 20 - Size., 21 - Slag., 22 - Undercut., 23 - Weld Spatter., 24 - Cleanliness not established/maintained., 25 - Documentation not correct., 26 - Etchings are not legible., 27 - Joint member material type is incorrect., 28 - MQS ID/MIC/material traceability not etched., 29 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'FINAL LAYER VT' AND OQE LIKE 'KICKREASON%';
--
---- 12. P2 RECORDS REVIEW Kick Reasons
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Documentation not correct., 02 - Joint member material type is incorrect., 03 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'RECORDS REVIEW' AND OQE LIKE 'KICKREASON%';
--
---- 13. P2 REFIT BASE MATERIAL 5XVT Kick Reasons
UPDATE PPLSCPJ.ROUTING_TYPE_OQES
SET DROPDOWN_LIST = '01 - Arc strike(s) - Previously welded Part 1 for refit., 02 - Burn-through - Previously welded Part 1 for refit., 03 - Crack(s) - Previously welded Part 1 for refit., 04 - Crater pit(s) - Previously welded Part 1 for refit., 05 - Excessive oxidation - Previously welded Part 1 for refit., 06 - Improper re-entrant angle - Previously welded Part 1 for refit., 07 - Incomplete fusion - Previously welded Part 1 for refit., 08 - Linear indication(s) - Previously welded Part 1 for refit., 09 - Slag - Previously welded Part 1 for refit., 10 - Weld spatter - Previously welded Part 1 for refit., 11 - Arc strike(s) - Previously welded Part 2 for refit., 12 - Burn-through - Previously welded Part 2 for refit., 13 - Crack(s) - Previously welded Part 2 for refit., 14 - Crater pit(s) - Previously welded Part 2 for refit., 15 - Excessive oxidation - Previously welded Part 2 for refit., 16 - Improper re-entrant angle - Previously welded Part 2 for refit., 17 - Incomplete fusion - Previously welded Part 2 for refit., 18 - Linear indication(s) - Previously welded Part 2 for refit., 19 - Slag - Previously welded Part 2 for refit., 20 - Weld spatter - Previously welded Part 2 for refit., 21 - Cleanliness not established/maintained., 22 - Documentation not correct., 23 - Etchings are not legible., 24 - Joint member material type is incorrect., 25 - MQS ID/MIC/material traceability not etched., 26 - Other (specify in Comments).'
WHERE PROCESS_TYPE = 'P2' AND ROUTING_TYPE = 'REFIT BASE MATERIAL 5XVT' AND OQE LIKE 'KICKREASON%';


--REFIT	P2	1
--REFIT BASE MATERIAL 5XVT	P2	2
--BASE MATERIAL WELD BUILD-UP	P2	3
--FIT	P2	4
--GRADE A	P2	5
--TACK	P2	6
--BUDDY CHECK	P2	7
--WELD ROOT LAYER	P2	8
--ROOT LAYER 5XVT	P2	9
--WELD INTERMEDIATE OR FINAL LAYER	P2	10
--FINAL LAYER VT	P2	11
--RECORDS REVIEW	P2	12
--CORRECT RECORD	P2	13
