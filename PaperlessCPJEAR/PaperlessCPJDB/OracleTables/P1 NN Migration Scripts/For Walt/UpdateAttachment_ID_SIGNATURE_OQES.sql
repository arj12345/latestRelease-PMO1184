
-- Currently in PPLSCPJ PROD Table SIGNATURE_OQES allows and contains records with NULL values on the ATTACHMENT_ID number field
-- P1 NN will require that ATTACMENT_ID can no longer be null and default to zero if value not set.
-- SQL statement below will update and commit all existing SIGNATURE_OQES records that contain null on ATTACHMENT_ID to zero values.

UPDATE PPLSCPJ.SIGNATURE_OQES
SET ATTACHMENT_ID = 0
WHERE ATTACHMENT_ID IS NULL;

commit;