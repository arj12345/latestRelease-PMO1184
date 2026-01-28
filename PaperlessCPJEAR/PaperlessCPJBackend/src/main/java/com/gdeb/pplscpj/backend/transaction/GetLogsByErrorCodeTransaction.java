package com.gdeb.pplscpj.backend.transaction;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.LogsJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.Logs;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import java.util.ArrayList;
import java.util.List;

public class GetLogsByErrorCodeTransaction extends Transaction {

    private String output;
    private String errorCode;

    private static final String QUERY =
            "SELECT l FROM Logs l WHERE l.errorCode = :errorCode ORDER BY l.logTime DESC";

    public GetLogsByErrorCodeTransaction(
            EntityManager em,
            SessionContext sc,
            String errorCode
    ) {
        super(em, sc);
        this.errorCode = errorCode;
    }

    @Override
    public void execute() {

        Query query = em.createQuery(QUERY);
        query.setParameter("errorCode", errorCode);

        List<Logs> results = query.getResultList();
        List<LogsJson> converted = convert(results);

        SimpleResponse response =
                new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(converted));

        setOutput(response);
    }

    private List<LogsJson> convert(List<Logs> results) {
        List<LogsJson> output = new ArrayList<>();
        for (Logs log : results) {
            output.add(new LogsJson(log));
        }
        return output;
    }

    private void setOutput(SimpleResponse response) {
        output = Chason.toString(response.generateJson());
    }

    @Override
    public String getOutput() {
        return output;
    }
}