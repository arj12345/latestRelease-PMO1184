package com.gdeb.pplscpj.util;

import java.util.Comparator;

public class RoutingSignatureComparator implements Comparator<RoutingSignatureWithRoutingNumber>{

	//RoutingSignature signature1;
	//RoutingSignature siganture2;
	
	
	
	@Override
	public int compare(RoutingSignatureWithRoutingNumber sig1, RoutingSignatureWithRoutingNumber sig2) {
		int c;
		
	    c = sig1.getRoutingNumber().compareTo(sig2.getRoutingNumber());
	    
	    if(sig1.getRoutingType().equals("WELD INT OR FINAL") && sig2.getRoutingType().equals("WELD INT OR FINAL")) {
	    if (c == 0)
	       c = sig1.getSubRoute().compareTo(sig2.getSubRoute());
	    }
	    if (c == 0)
	       c = sig1.getDateTime().compareTo(sig2.getDateTime());
	    if (c == 0) {
	       c = sig1.getChangeNumber().compareTo(sig2.getChangeNumber());
	    }
	    return c;
	}

}
