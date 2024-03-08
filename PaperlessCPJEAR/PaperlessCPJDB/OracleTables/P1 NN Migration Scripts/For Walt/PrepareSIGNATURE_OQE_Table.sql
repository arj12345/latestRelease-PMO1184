-- As of 4/8/23 SIGNATURE_OQE table contains 4350 total records
-- 15 Identified using below query.  These need counter value prepared to remove duplicate PK, before migrating.  
-- Primary key constraints on new SIGNATURE_OQES table being ID, XREF, SEQ, COUNTER1, COUNTER2 will cause unique constraint in migration script if not prepared properly.
-- 8 unique signature IDS identified to be cleaned, 412, 413, 508,528,557,559,567,577
-- New SIGNATURE_OQES table includes signature_id collection 'TOTAL THIKCNESS that also needs counter value update before migration script can run properly.
--select signature_id, counter from PPLSCPJ.SIGNATURE_OQE group by signature_id, counter having count(*) > 1;


UPDATE PPLSCPJ.SIGNATURE_OQE
SET COUNTER = 98
WHERE signature_id in (412, 413, 508,528,557,559,567,577) and name = 'OverallTotalT1';


UPDATE PPLSCPJ.SIGNATURE_OQE
SET COUNTER = 99
WHERE signature_id in (412, 413, 508,528,557,559,567,577) and name = 'OverallTotalT2';

UPDATE PPLSCPJ.SIGNATURE_OQE
SET COUNTER = 99
WHERE signature_id in (623) and name = 'TOTAL_THICKNESS';

commit;