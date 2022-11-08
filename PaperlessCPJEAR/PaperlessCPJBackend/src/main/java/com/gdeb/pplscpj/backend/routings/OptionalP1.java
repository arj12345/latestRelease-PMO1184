package com.gdeb.pplscpj.backend.routings;

import java.util.Arrays;

public enum OptionalP1{
    CONSUMABLE_INSERT("CONSUMABLE INSERT"),
    GRADE_A("GRADE A"),
    BUDDY_CHECK("BUDDY CHECK"),
    ROOT_KICK_CORRECTED("ROOT KICK CORRECTED"),
    INT_LAYER_INSPECTION("INT LAYER INSPECTION"),
    INT_KICK_CORRECTED("INT KICK CORRECTED"),
    FVT_KICK_CORRECTED("FVT KICK CORRECTED"),
    FINAL_PT_MT_INSP("FINAL PT MT INSP"),
    PT_MT_KICK_CORRECTED("PT MT KICK CORRECTED"),
    RTKICKCORRECTED("RT KICK CORRECTED"),
    RTKICK5XVT("RT KICK 5XVT");

    private final String routingName;

    OptionalP1(String routingName){
        this.routingName = routingName;
    }

    public String getRoutingName(){
        return routingName;
    }
    
    public static boolean includes(String routing) {
        return Arrays.stream(OptionalP1.values()).anyMatch((t) -> t.getRoutingName().equals(routing));
    }

}

