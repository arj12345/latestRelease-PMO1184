package com.gdeb.pplscpj.backend.transaction;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignatureOQESJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesAndFillersJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.google.common.collect.Lists;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import java.util.ArrayList;
import java.util.List;

public class GetSignaturesForCutChitTransaction extends Transaction {

    private String output;
    private String xrefId;
    private String xrefSeq;
    private String processType;

    public GetSignaturesForCutChitTransaction(EntityManager em, SessionContext sc, String xrefId, String xrefSeq, String processType) {
        super(em, sc);
        this.xrefId = xrefId;
        this.xrefSeq = xrefSeq;
        this.processType = processType;
    }

    @Override
    public void execute() {
        Integer xrefSeqInt = Integer.parseInt(xrefSeq);

        if (xrefSeq != null) {
            List<SignatureWithOqesAndFillersJson> signsWithOQEsFillersList = Lists.newArrayList();

            Query query = em.createQuery(
                    "Select a from RoutingSignature a, Routing b where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = b.id.routingType and b.id.processType = :arg3 and a.kicked = null order by b.routingOrder, a.subRoute, b.routingOrderSecondary, a.changeNumber, a.dateTime");

            query.setParameter("arg1", xrefId);
            query.setParameter("arg2", xrefSeq);
            query.setParameter("arg3", processType);

            List<RoutingSignature> resultList = query.getResultList();

            List<RoutingSignature> listWithoutRegularKicks = filterOutNonReworkKicksOnCurrentSequence(resultList);

            List<RoutingSignature> currentSequenceLastOfRoutingType = filterDownToLastOfRoutingType(listWithoutRegularKicks);

            for (RoutingSignature rs : currentSequenceLastOfRoutingType) {
                long signatureId = rs.getId();

                Query signatureOQESQuery = em
                        .createQuery("Select a from SignatureOQES a where a.id.signatureId = :arg1 order by a.id.counter1, a.id.counter2");
                signatureOQESQuery.setParameter("arg1", signatureId);

                List<SignatureOQES> signatureOQES = signatureOQESQuery.getResultList();

                List<SignatureOQESJson> convertedSignatureOQES = convertSignatureOQES(signatureOQES);

                SignatureWithOqesAndFillersJson signatureWithOQEsAndFillers = new SignatureWithOqesAndFillersJson(
                        new RoutingSignatureJson(rs), convertedSignatureOQES);

                signsWithOQEsFillersList.add(signatureWithOQEsAndFillers);
            }

            SimpleResponse response = createResponse(signsWithOQEsFillersList);
            setOutput(response);
        }

    }

    private List<RoutingSignature> filterOutNonReworkKicksOnCurrentSequence(List<RoutingSignature> resultList) {
        List<RoutingSignature> filteredList = Lists.newArrayList();
        ;

        //filter out any KICK routings that are missing the admin sign type
        for (RoutingSignature sig : resultList) {
            if (!(sig.getSignType().equals("K") && sig.getAdminSignType() == null)) {
                filteredList.add(sig);
            }
        }

        return filteredList;
    }

    private List<RoutingSignature> filterDownToLastOfRoutingType(List<RoutingSignature> routingList) {
        List<RoutingSignature> filteredList = Lists.newArrayList();

        RoutingSignature previousRouting = null;
        for (int i = 0; i < routingList.size(); i++) {//RoutingSignatureJson routing : routingList) {
            // do this for the first in the list
            RoutingSignature routing = routingList.get(i);

            if (routingList.size() == 1) { //If there is only 1 in the list, just add it and continue (without this it was getting skipped over)
                filteredList.add(routingList.get(0));
                continue;
            }

            if (i == 0) {
                previousRouting = routingList.get(0);
                continue;
            }

            // If the current routing = the previous, then we have not yet gotten to the last in a routing type group
            if (routing.getRoutingType().equals(previousRouting.getRoutingType()) //&& routing.getChangeNumber().equals(previousRouting.getChangeNumber())
                    && subRoutesMatch(routing, previousRouting)) {
        		//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
                if (!routing.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")) {
					//special case for PIP TRADE RTI to check on change number since it is the only case (so far) that has multiple signs of the same routing name with no subroutes
					//P1 ROOT NDT also falls under this category
					//PMO-1184 Drop 3 Changed named from ROOT NDT to ROOT LAYER 5XVT
                	if ((processType.equals("P1") && routing.getRoutingType().equals("ROOT LAYER 5XVT")) || routing.getRoutingType().equals("PIP TRADE RTI") || routing.getRoutingType().equals("BURN JS RTI") || routing.getRoutingType().equals("CAULK JS RTI")) { 
                        if (routing.getChangeNumber().equals(previousRouting.getChangeNumber())) {
                            previousRouting = routing;
                        } else {
                            filteredList.add(previousRouting);
                            previousRouting = routing;
                        }
                    } else {
                        previousRouting = routing;
                    }
            		//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
                } else if (routing.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER") && routing.getChangeNumber().equals(previousRouting.getChangeNumber())) {
                    previousRouting = routing;
                } else if (routing.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER")) {
                    // Else, it is a new routing type, meaning we got to the last of a routing type and we want to add that to the filtered list
                    filteredList.add(previousRouting);
                    previousRouting = routing;
                }
            } else {
                // Else, it is a new routing type, meaning we got to the last of a routing type and we want to add that to the filtered list
                filteredList.add(previousRouting);
                previousRouting = routing;
            }

            // The last in this list will be the last of a change # group for a routing
            // because of the way the logic is, this had to be added or the last routing would be skipped over
            if (i == routingList.size() - 1) {
                filteredList.add(routing);
            }
        }

        return filteredList;
    }

    private boolean subRoutesMatch(RoutingSignature currentSeq, RoutingSignature previousSeq) {

        if (currentSeq.getSubRoute() == null && previousSeq.getSubRoute() == null) {
            return true;
        } else if (currentSeq.getSubRoute() == null && previousSeq.getSubRoute() != null) {
            return false;
        } else if (currentSeq.getSubRoute() != null && previousSeq.getSubRoute() == null) {
            return false;
        } else if (currentSeq.getSubRoute().equals(previousSeq.getSubRoute())) {
            return true;
        } else {
            return false;
        }
    }

    private List<SignatureOQESJson> convertSignatureOQES(List<SignatureOQES> results) {
        List<SignatureOQESJson> output = new ArrayList<>();
        for (SignatureOQES s : results) {
            output.add(new SignatureOQESJson(s));
        }

        return output;
    }

    private SimpleResponse createResponse(List<SignatureWithOqesAndFillersJson> results) {
        return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
    }

    @Override
    public String getOutput() {
        return output;
    }

    private void setOutput(SimpleResponse response) {
        output = Chason.toString(response.generateJson());
    }
}
