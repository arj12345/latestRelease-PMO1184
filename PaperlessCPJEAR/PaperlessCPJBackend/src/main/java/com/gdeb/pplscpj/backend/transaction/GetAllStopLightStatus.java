package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingSignature;
import com.gdeb.pplscpj.db.model.SignatureOqe;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;

public class GetAllStopLightStatus extends Transaction {

	private String output;
	private String xrefId;

	public GetAllStopLightStatus(EntityManager em, SessionContext sc, String xrefId) {
		super(em, sc);
		this.xrefId = xrefId;
	}

	@Override
	public void execute() {

		// Currently for POLY type of XREFS the oqe where red/yello/green is stored has
		// to be on first routing defined as PLY PRE or POLY PRE-INSTALLATION
		Query signatures = em.createQuery(
				"Select a from RoutingSignature a where a.xrefId = :arg1 and (a.signType = 'S' or a.signType = 'P') and a.kicked = null and a.routingType = 'PLY PRE'");

		Query redGreenYellowOQE = em.createQuery(
				"Select a from SignatureOqe a where a.id.signatureId = :arg3 and a.id.name = 'POLY_STOPLIGHT_STATUS'");

		signatures.setParameter("arg1", xrefId);

		List<RoutingSignature> signaturesL = signatures.getResultList();

		System.out.println("Number or PLY PRE Signatures: " + signaturesL.size());

		if (signaturesL.size() > 0) {

			String messageR = "Stop light status for all sequences for xref " + this.xrefId;
			JsonArray responseDataArray = new JsonArray();

			for (RoutingSignature signature : signaturesL) {
				long signatureID = signature.getId();

				redGreenYellowOQE.setParameter("arg3", signatureID);

				List<SignatureOqe> redYelloGreenOQEValues = redGreenYellowOQE.getResultList();

				if (redYelloGreenOQEValues.size() == 1) {

					JsonObject jo = new JsonObject();
					jo.addProperty("Sequence", signature.getXrefSeq());
					jo.addProperty("GreenYellowRedStatus", redYelloGreenOQEValues.get(0).getValue());

					responseDataArray.add(jo);


				} else {
					// NA or Not Available condition. A PLY PRE routing was not found and oqe status
					// for red, yellow, green could not be established
					setOutput(new SimpleResponse(true, "Signature Found but no OQE for Stoplight Status", Chason.convert("NA")));

				}

			}

			setOutput(new SimpleResponse(true, messageR, responseDataArray));

//		} else if (signaturesL.size() > 1) {
//			// Error message since there should never be more than one valid signature
//			setOutput(new SimpleResponse(true, "ERROR: Too many valid signatures found for PLY PRE routing."));
		} else {
			// NA or Not Available condition. Covers valid scenarios where no PLY PRE
			// routing has been signed yet.
			setOutput(new SimpleResponse(true, "Stop light status not available", Chason.convert("NA")));
		}

	}

	@Override
	public String getOutput() {
		return output;
	}

	private SimpleResponse createResponse(List<RoutingSignatureJson> results) {
		return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
	}

	private void setOutput(SimpleResponse response) {
		output = Chason.toString(response.generateJson());
	}
}
