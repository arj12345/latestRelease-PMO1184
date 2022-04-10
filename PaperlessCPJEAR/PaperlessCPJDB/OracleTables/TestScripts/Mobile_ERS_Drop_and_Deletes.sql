select distinct process_type from pplscpj.routings;
select distinct process_type from pplscpj.state_transition;


-- **** DO NOT RUN the below commands unless you are admin and know what you are doing
drop table PPLSCPJ.ROUTING_TYPE_OQES;
drop table PPLSCPJ.STATE_TRANSITION;
drop table PPLSCPJ.ROUTINGS;

update pplscpj.kafka_codes set url = null;


-- Delete all records for given XREF from table
delete from pplscpj.overall_data where xref_id = '9BQA4';
delete from pplscpj.overall_xref_seq_data where xref_id = '9BQA4';
delete from pplscpj.routings_summary where xref_id = '9BQA4';
delete from pplscpj.routing_signatures where xref_id = '9BQA4';