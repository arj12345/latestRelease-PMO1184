package com.gdeb.pplscpj.backend.routings;

import java.util.Arrays;

public enum OptionalP2{
    GRADE_A("GRADE A"),
    BUDDY_CHECK("BUDDY CHECK"),
    //ROOT_UNSAT_CORRECTED("ROOT UNSAT CORRECTED"), //pmo1184 drop 3 removed
    //UNSAT_CORRECTED("UNSAT CORRECTED"), //pmo1184 drop 3 removed
	REFIT_BASE_MATERIAL_5XVT("REFIT BASE MATERIAL 5XVT"), //pmo1184 drop 3 added routing for P2
	BASE_MATERIAL_WELD_BUILDUP("BASE MATERIAL WELD BUILD-UP"), //pmo1184 drop 3 added routing for P2
	CORRECT_RECORD("CORRECT RECORD"), //pmo1184 drop 3 added routing for P2
	RECORDS_REVIEW("RECORDS REVIEW"); //pmo1184 drop 3 added routing for P2

    private final String routingName;

    OptionalP2(String routingName){
        this.routingName = routingName;
    }

    public String getRoutingName(){
        return routingName;
    }
    
    public static boolean includes(String routing) {
        return Arrays.stream(OptionalP2.values()).anyMatch((t) -> t.getRoutingName().equals(routing));
    }

}

