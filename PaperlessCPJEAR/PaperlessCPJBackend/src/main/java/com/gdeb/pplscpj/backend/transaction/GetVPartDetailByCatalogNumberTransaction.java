package com.gdeb.pplscpj.backend.transaction;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.VPartDetailJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.VPartDetail;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import java.util.ArrayList;
import java.util.List;

public class GetVPartDetailByCatalogNumberTransaction extends Transaction {

    private String output;
    private String catalogNumber;

    private static final String QUERY =
            "SELECT v FROM VPartDetail v WHERE v.catalogNumber = :catalogNumber";

    public GetVPartDetailByCatalogNumberTransaction(
            EntityManager em,
            SessionContext sc,
            String catalogNumber
    ) {
        super(em, sc);
        this.catalogNumber = catalogNumber;
    }

    @Override
    public void execute() {

        Query query = em.createQuery(QUERY);
        query.setParameter("catalogNumber", catalogNumber);

        List<VPartDetail> results = query.getResultList();
        List<VPartDetailJson> converted = convert(results);

        SimpleResponse response =
                new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(converted));

        setOutput(response);
    }

    private List<VPartDetailJson> convert(List<VPartDetail> results) {
        List<VPartDetailJson> output = new ArrayList<>();
        for (VPartDetail vPartDetail : results) {
            output.add(new VPartDetailJson(vPartDetail));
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
