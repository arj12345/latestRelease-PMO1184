package com.gdeb.pplscpj.backend.transaction;

import java.sql.Timestamp;
import java.util.Date;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.db.model.Logs;
import com.google.gson.JsonElement;

public class InsertLogTransaction extends Transaction {

    private byte[] body;
    private String output;

    public InsertLogTransaction(EntityManager em, SessionContext sc, byte[] body) {
        super(em, sc);
        this.body = body;
    }

    @Override
    public void execute() {

        JsonElement json = null;
        try {

            json = gson.fromJson(new String(body), JsonElement.class);

            Logs record = Chason.convert(em, Logs.class, json);

            this.validateRecord(record);

            em.persist(record);
            em.flush();
            em.getEntityManagerFactory().getCache().evictAll();

            output = Chason.toString(new SimpleResponse(true, GENERIC_SUCCESS, null).generateJson());

            System.out.println("Output: " + output);
        } catch (Throwable e) {
            output = Chason.toString(new SimpleResponse(false, GENERIC_FAILURE, null).generateJson());
            System.out.println("Output: " + output);
            e.printStackTrace();
            throw new BadRequestException("Form submitted was improperly formatted.");
        }

    }

    private void validateRecord(Logs record) {

        Query query = em.createQuery("SELECT MAX(l.logId) FROM Logs l");
        Long maxId = (Long) query.getSingleResult();

        long newLogId = (maxId != null) ? maxId + 1 : 1;
        record.setLogId(newLogId);

        record.setLogTime(new Timestamp(new Date().getTime()));

        System.out.println("Log Record before persist: " + record.toString());
    }

    @Override
    public String getOutput() {
        return output;
    }

}
