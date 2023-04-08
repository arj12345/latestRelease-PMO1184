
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
