package com.gdeb.pplscpj.backend.routings;

import java.util.Arrays;

public enum OptionalP1{
    CONSUMABLE_INSERT("CONSUMABLE INSERT"),
    GRADE_A("GRADE A"),
    BUDDY_CHECK("BUDDY CHECK"),
    ROOT_KICK_REWORK("ROOT KICK REWORK"),
    INT_LAYER_INSPECTION("INT LAYER INSPECTION"),
    INT_KICK_REWORK("INT KICK REWORK"),
    FVT_KICK_REWORK("FVT KICK REWORK"),
    FINAL_PT_MT_INSP("FINAL PT MT INSP"),
    PT_MT_KICK_REWORK("PT MT KICK REWORK"),
    RTKICKREWORK("RT KICK REWORK"),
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

