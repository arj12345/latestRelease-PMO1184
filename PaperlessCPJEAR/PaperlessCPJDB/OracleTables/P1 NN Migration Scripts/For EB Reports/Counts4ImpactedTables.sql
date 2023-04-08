SET ECHO ON;
select count(*) from PPLSCPJ.FILLER_OQE;
select count(*) from PPLSCPJ.ROUTING_SIGNATURES;
select count(*) from PPLSCPJ.SIGNATURE_OQE;
select count(*) from PPLSCPJ.SIGNATURE_OQES;

-- As of 4/8/23 SIGNATURE_OQE table contains 4350 total records
-- 15 Identified using below query.  These need counter value prepared to remove duplicate PK, before migrating.  
-- Primary key constraints on new SIGNATURE_OQES table being ID, XREF, SEQ, COUNTER1, COUNTER2 will cause unique constraint in migration script if not prepared properly.
-- 8 unique signature IDS identified to be cleaned, 412, 413, 508,528,557,559,567,577
-- New SIGNATURE_OQES table includes signature_id collection 'TOTAL THIKCNESS that also needs counter value update before migration script can run properly.
select signature_id, counter from PPLSCPJ.SIGNATURE_OQE group by signature_id, counter having count(*) > 1;


--SET ECHO ON;
--delete from PPLSCPJ.FILLER_OQE;
--delete from PPLSCPJ.ROUTING_SIGNATURES;
--delete from PPLSCPJ.SIGNATURE_OQE;
--delete from PPLSCPJ.SIGNATURE_OQES;