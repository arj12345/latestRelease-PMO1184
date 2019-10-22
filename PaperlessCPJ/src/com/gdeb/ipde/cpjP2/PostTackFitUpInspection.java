package com.gdeb.ipde.cpjP2;

public class PostTackFitUpInspection extends CPJP2State {


	public PostTackFitUpInspection() {
		
	}
	
	//Save any values that came from the client.  
	// Do we allow incomplete saves or wait until completely populated
	private void saveBuddyCheckFieldsFields() {
		// TODO Auto-generated method stub
		
	}

	//KEITH- any sign quals?
	@Override
    public void sign(String arg) {
		//2. Validate BuddyCheckFields
		//3. Get new state from transition rules table based on arg 
		//4. One Transaction- Update CpjP2Manager to new state and  Save signature 
    }
	
    @Override
    public void unsign() {
 
    }

    @Override
    public boolean prev() {
          // TODO Auto-generated method stub
          return false;
    }


}
