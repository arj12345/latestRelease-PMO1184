package com.gdeb.pplscpj.backend.transaction;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.backend.json.StateTransitionJson;
import com.gdeb.pplscpj.db.model.Routing;
import com.gdeb.pplscpj.db.model.StateTransition;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;
import java.util.ArrayList;
import java.util.List;

public class GetStateTransitionTransaction extends Transaction{

    private String output;
    private String processType;
    private String routingType;

    public GetStateTransitionTransaction(EntityManager em, SessionContext sc, String processType, String routingType) {
        super(em, sc);
        this.processType = processType;
        this.routingType = routingType;
    }

    @Override
    public void execute() {

//        Query query = em.createQuery("select A from StateTransition A where A.id.currentRoutingType = :arg1 and A.id.processType = :arg2");//        Query query = em.createQuery("select a from StateTransition a where a.id.currentRoutingType = :arg1 and a.id.processType = :arg2");
        Query query = em.createQuery("select A from StateTransition A where A.id.currentRoutingType = :arg1 and A.id.processType = :arg2");//        Query query = em.createQuery("select a from StateTransition a where a.id.currentRoutingType = :arg1 and a.id.processType = :arg2");

        query.setParameter("arg1", routingType);
        query.setParameter("arg2", processType);

        List<StateTransition> resultList = query.getResultList();
        List<StateTransitionJson> converted = convert(resultList);
        SimpleResponse response = createResponse(converted);
        setOutput(response);

    }

    private List<StateTransitionJson> convert(List<StateTransition> results) {
        List<StateTransitionJson> output = new ArrayList<>();
        for(StateTransition result : results){
            output.add(new StateTransitionJson(result));
        }

        return output;
    }

    @Override
    public String getOutput() {
        return output;
    }

    private SimpleResponse createResponse(List<StateTransitionJson> results) {
        return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
    }

    private void setOutput(SimpleResponse response){
        output = Chason.toString(response.generateJson());
    }
}

