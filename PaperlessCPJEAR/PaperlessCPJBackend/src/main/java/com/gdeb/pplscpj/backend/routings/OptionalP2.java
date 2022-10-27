package com.gdeb.pplscpj.backend.routings;

import java.util.Arrays;

public enum OptionalP2{
    GRADE_A("GRADE A"),
    BUDDY_CHECK("BUDDY CHECK"),
    ROOT_UNSAT_CORRECTED("ROOT UNSAT CORRECTED"),
    UNSAT_CORRECTED("UNSAT CORRECTED"),
    ROOT_KICK_CORRECTED("ROOT KICK CORRECTED");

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

