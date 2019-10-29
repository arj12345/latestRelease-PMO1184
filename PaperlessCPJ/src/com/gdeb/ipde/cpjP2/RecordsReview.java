package com.gdeb.ipde.cpjP2;

import java.util.HashMap;

public class RecordsReview extends CPJP2State {
	
	public RecordsReview() {
		//Check prevs.  If this list contains RecordsReview, 
		// then Get new state from transition rules table and Update CpjP2Manager to new state 
	}
	
	//Save potential ERS comments.  
	private void saveRecordsReviewFields(String args) {
		// TODO Auto-generated method stub
		
	}
	//Ask Keith about this, consumable insert scenario is weird, we never sign for root weld
	@Override
    public void sign(String arg) {
		//1. Validate RecordsReview data
		//2. One Transaction- Update CpjP2Manager to COMPLETE and  Save signature 
    }
	
    public void kick(HashMap prevs) {
		//1. Validate RecordsReview data
		//2. Get new state from transition rules table based on arg 
    	//3. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
 
    }

}

