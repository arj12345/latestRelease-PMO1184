package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.PolySummaryThicknessDataJson;
import com.gdeb.pplscpj.backend.json.RoutingsSummaryJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.RoutingsSummary;
import com.gdeb.pplscpj.db.model.SignatureOqe;

public class GetLeadThicknessTransaction extends Transaction {

    private String output;
    private String xref;
    private String sequence;
    private String processType;

    public GetLeadThicknessTransaction(EntityManager em, SessionContext sc, String xref, String sequence, String processType) {
        super(em, sc);
        this.xref = xref;
        this.sequence = sequence;
        this.processType = processType;
    }

    @Override
    public void execute() {
        int sequenceNumber = Integer.parseInt(sequence);
        List<PolySummaryThicknessDataJson> allPolySummaryThicknessData = new ArrayList<>();
        String currentSequence = "01";
        
            if(sequenceNumber<10) {
                currentSequence = "0"+sequenceNumber;
            }

            Query query = em.createQuery(
                    "Select a from RoutingSignature a where a.xrefId = :arg1 and a.xrefSeq = :arg2 and a.routingType = :arg3 and a.kicked = null and a.signType != 'K' order by a.subRoute, a.changeNumber, a.dateTime");

            
            query.setParameter("arg1", xref);
            query.setParameter("arg2", currentSequence);
            
            switch(processType) {
            case "LEADF1" :
            	query.setParameter("arg3", "SHEET FAB VT INSP");
            	break;
            case "LEADP1" :
            	query.setParameter("arg3", "PIP VT INSP");
            	break;
            case "LEADL3" :
            	query.setParameter("arg3", "SHT LAND VT INSP");
            	break;
            case "LEADC4":
            	query.setParameter("arg3", "CAULK J/S RTI");
            	break;
            case "LEADF4":
            	query.setParameter("arg3", "CAULK J/S VT INSP");
            	break;
            
            }

            

            List<RoutingSignature> resultList = query.getResultList();
            List<List<SignatureOqe>> allSignatureOQes = new ArrayList<>();

            for (RoutingSignature rs : resultList) {
                long signatureId = rs.getId();

                // Create query to find all the matching signature OQE records using this
                // foreign key id
                Query signatureOQEQuery = em
                        .createQuery("Select a from SignatureOqe a where a.id.signatureId = :arg1 order by a.counter");
                signatureOQEQuery.setParameter("arg1", signatureId);

                List<SignatureOqe> signatureOQEs = signatureOQEQuery.getResultList();
                allSignatureOQes.add(signatureOQEs);
            }

            //PolySummaryThicknessDataJson polySummaryThicknessDataJson = new PolySummaryThicknessDataJson(allSignatureOQes);
            //allPolySummaryThicknessData.add(polySummaryThicknessDataJson);
        float leadTotalThickness = 0.0f;


        //List<RoutingsSummaryJson> converted = convert(resultList);
        SimpleResponse response = createResponse(leadTotalThickness);
        setOutput(response);

    }

	/*private List<RoutingsSummaryJson> convert(List<RoutingsSummary> results) {
		List<RoutingsSummaryJson> output = new ArrayList<>();
		for (RoutingsSummary signature : results) {
			output.add(new RoutingsSummaryJson(signature));
		}

		return output;
	}*/

    private SimpleResponse createResponse(float results) {
        return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
    }

    private void setOutput(SimpleResponse response) {
        output = Chason.toString(response.generateJson());
    }

    @Override
    public String getOutput() {
        return output;
    }


}
