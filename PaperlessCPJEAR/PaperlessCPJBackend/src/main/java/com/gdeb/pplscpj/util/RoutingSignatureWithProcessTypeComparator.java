package com.gdeb.pplscpj.util;

import java.util.Comparator;

import com.gdeb.pplscpj.backend.json.RoutingSignatureJson;
import com.gdeb.pplscpj.backend.json.SignatureWithOqesFillersAndProcessTypeJson;

public class RoutingSignatureWithProcessTypeComparator implements Comparator<SignatureWithOqesFillersAndProcessTypeJson>{
	
	@Override
	public int compare(SignatureWithOqesFillersAndProcessTypeJson sig1, SignatureWithOqesFillersAndProcessTypeJson sig2) {
		int c;
		
		RoutingSignatureJson signature1 = sig1.getSignature();
		RoutingSignatureJson signature2 = sig2.getSignature();
		
		c = sig1.getRoutingNumber().compareTo(sig2.getRoutingNumber());
		//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
		if ((signature1.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER") && signature2.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER"))
				|| ((signature1.getRoutingType().equals("PLY LAYER") || (signature1.getRoutingType().equals("PLY CHECK")))
						&& (signature2.getRoutingType().equals("PLY LAYER")
								|| (signature2.getRoutingType().equals("PLY CHECK"))))) {
			if (c == 0)
				c = signature1.getSubRoute().compareTo(signature2.getSubRoute());
		}
		if ((signature1.getRoutingType().equals("PLY LAYER") || (signature1.getRoutingType().equals("PLY CHECK")))
				&& (signature2.getRoutingType().equals("PLY LAYER") || (signature2.getRoutingType().equals("PLY CHECK")))) {
			if (c == 0)
				c = sig1.getSecondaryRoutingNumber().compareTo(sig2.getSecondaryRoutingNumber());
		}
		if (c == 0)
			c = signature1.getDateTime().compareTo(signature2.getDateTime());
		if (c == 0) {
			c = signature1.getChangeNumber().compareTo(signature2.getChangeNumber());
		}
		return c;
	}

}

