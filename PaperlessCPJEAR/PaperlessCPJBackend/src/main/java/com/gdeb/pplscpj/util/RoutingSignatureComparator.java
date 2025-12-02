package com.gdeb.pplscpj.util;

import java.util.Comparator;

public class RoutingSignatureComparator implements Comparator<RoutingSignatureWithRoutingNumber> {

	// RoutingSignature signature1;
	// RoutingSignature siganture2;

	@Override
	public int compare(RoutingSignatureWithRoutingNumber sig1, RoutingSignatureWithRoutingNumber sig2) {
		int c;

		c = sig1.getRoutingNumber().compareTo(sig2.getRoutingNumber());
		//PMO-1184 Drop 3 Changed named from WELD INT OR FINAL to WELD INTERMEDIATE OR FINAL LAYER
		if ((sig1.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER") && sig2.getRoutingType().equals("WELD INTERMEDIATE OR FINAL LAYER"))
				|| ((sig1.getRoutingType().equals("PLY LAYER") || (sig1.getRoutingType().equals("PLY CHECK")))
						&& (sig2.getRoutingType().equals("PLY LAYER")
								|| (sig2.getRoutingType().equals("PLY CHECK"))))) {
			if (c == 0)
				c = sig1.getSubRoute().compareTo(sig2.getSubRoute());
		}
		if ((sig1.getRoutingType().equals("PLY LAYER") || (sig1.getRoutingType().equals("PLY CHECK")))
				&& (sig2.getRoutingType().equals("PLY LAYER") || (sig2.getRoutingType().equals("PLY CHECK")))) {
			if (c == 0)
				c = sig1.getSecondaryRoutingNumber().compareTo(sig2.getSecondaryRoutingNumber());
		}
		if (c == 0)
			c = sig1.getDateTime().compareTo(sig2.getDateTime());
		if (c == 0) {
			c = sig1.getChangeNumber().compareTo(sig2.getChangeNumber());
		}
		return c;
	}

}
