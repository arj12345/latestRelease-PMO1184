package com.gdeb.pplscpj.backend.transaction;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.SimpleResponse;

public class BiMetallicPreHeatValidationTransaction extends Transaction {

    private String output;
    private String techSheet;
    private Double thickestDim;
    private Double preHeat;
    private String jiMaterial;
    private String jointType;

    public BiMetallicPreHeatValidationTransaction(EntityManager em, SessionContext sc, String techSheet, String thickestDim, String preHeat, String jiMaterial, String jointType) {
        super(em, sc);
        this.techSheet = techSheet;
        this.thickestDim = Double.valueOf(thickestDim);
        this.preHeat = Double.valueOf(preHeat);
        this.jiMaterial = jiMaterial;
        this.jointType = jointType;
    }

    @Override
    public void execute() {

    	String responseString = "Validation Passed";
    	
    	if(techSheet != null && !techSheet.isEmpty()) {
    		if(techSheet.equals("Y09A02") || techSheet.equals("Y09H01") || techSheet.equals("Y09H05")) {
    			responseString = validatePreHeatScenario1(techSheet, thickestDim, preHeat);
    		}
    		else if(techSheet.equals("Y10H01") || techSheet.equals("Y10F01") || techSheet.equals("Y10F02")) {
    			responseString = validatePreHeatScenario2(techSheet, thickestDim, preHeat, jiMaterial, jointType);
    		}
    		else if(techSheet.equals("YD6E01") || techSheet.equals("YD6E02") || techSheet.equals("YD6H05")) {
    			responseString = validatePreHeatScenario3(techSheet, thickestDim, preHeat, jiMaterial);
    		}
    		else if(techSheet.equals("YE0E02") || techSheet.equals("YE0H03") || techSheet.equals("YE0H04")) {
    			responseString = validatePreHeatScenario4(techSheet, thickestDim, preHeat, jiMaterial);
    		}
    		else if(techSheet.equals("YE6E02") || techSheet.equals("YE6H04") || techSheet.equals("YE6H05") || techSheet.equals("YE6H06")) {
    			responseString = validatePreHeatScenario5(techSheet, thickestDim, preHeat, jiMaterial);
    		}
    		else if(techSheet.equals("YE7E01") || techSheet.equals("YE7E02") || techSheet.equals("YE7E03") || techSheet.equals("YE7H01") 
    				|| techSheet.equals("YE7H02") || techSheet.equals("YE7H03") || techSheet.equals("YE7H05") || techSheet.equals("YE7H06")) {
    			responseString = validatePreHeatScenario6(techSheet, thickestDim, preHeat, jiMaterial);
    		}
    		else {
    			responseString =  "Validation Failed - Tech Sheet " + techSheet + " is not a bi-metallic tech sheet.";
    		}
    	}
    	
        SimpleResponse response = createResponse(responseString);
        setOutput(response);
    }

    //All of the following methods will each cover a page of the document that Jason Taylor created. Each
    //page covers a subset of technique sheets and the corresponding checks that need to be made.
    //document is located at X:\ENG.604.IPDE\IPDE_Program\IPDE_Business\Task_Folders\Paperless_CPJ_Folder\Weld Layer Pre-Heat Temp Process Maps.pdf
    
    //The first page scenario for Y09A02,Y09H01,Y09H05
    private String validatePreHeatScenario1(String techSheet, Double thickestDim, Double preHeat) {
    	String responseString = "Validation Passed";
    	
    	//Is “Thickest dim mem (part 1)” or “Thickest dim mem (part 2)” field entry less than “1.125"?
    	if(thickestDim < 1.125) {
    		//Is "Pre-heat part 1" or "Pre-heat part 2" field entry less than "125"?
    		if(preHeat < 125) {
    			//Do not allow signature and display error message.
    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " pre heat field entry cannot be less than 125";
    		}
    	}//Is “Thickest dim mem (part 1)” or “Thickest dim mem (part 2)” field entry equal to 1.125" up to and including 2.750"?
    	else if(thickestDim >= 1.125 && thickestDim <=2.750) {
    		//Is “Pre-heat part 1" or “Pre-heat part 2" field entry less than 150?
    		if(preHeat < 150) {
    			//Do not allow signature and display error message.
    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " pre heat field entry cannot be less than 150";
    		}
    	}//Is “Thickest dim mem (part 1)” or “Thickest dim mem (part 2)” field entry greater than 2.750"?
    	else if(thickestDim > 2.750) {
    		//Is “Pre-heat part 1" or “Pre-heat part 2" field entry less than 200?
    		if(preHeat < 200) {
    			//Do not allow signature and display error message.
    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " pre heat field entry cannot be less than 200";
    		}
    	}
    	
    	return responseString;
    }
    
    //The second page scenario for Y10H01, Y10F01, Y10F02
    private String validatePreHeatScenario2(String techSheet, Double thickestDim, Double preHeat, String jiMaterial, String jointType) {
    	String responseString = "Validation Passed";
    	
    	//Is “Thickest mem dim (part 1)” or “Thickest mem dim (part 2)” field entry “0.500" or less?
    	if(thickestDim <= .500) {
    		//Is “JI material type 1” or “JI material type 2” field equal to “HY-100”?
    		if(jiMaterial.equalsIgnoreCase("HY-100")) {
    			//Is “Joint type” field equal to “WB”?
    			if(jointType.equalsIgnoreCase("WB")) {
    				//Is “Pre-heat part 1" or “Pre-heat part 2” field entry less than 125?
    	    		if(preHeat < 125) {
    	    			//Do not allow signature and display error message.
    	    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " on a butt weld (WB) joint pre heat field entry cannot be less than 125";
    	    		}
    			}//Is “Joint type” field not equal to “WB”?
    			else {
    				//Is “Pre-heat part 1" or “Pre-heat part 2” field entry less than 60?
    				if(preHeat < 60) {
    	    			//Do not allow signature and display error message.
    	    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " on a non butt weld (WB) joint pre heat field entry cannot be less than 60";
    	    		}
    			}
    		}
    		else {
    			//Do not allow signature and display error message.
    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be HY-100";
    		}
    	}//Is “Thickest dim mem (part 1)” or “Thickest dim mem (part 2)” field entry greater than “0.500” and up to and including “1.125"?
    	else if(thickestDim > .500 && thickestDim <=1.125) {
    		//Is “JI material type 1” or “JI material type 2” field equal to “HY-100”?
    		if(jiMaterial.equalsIgnoreCase("HY-100")) {
    			//Is “Pre-heat part 1" or “Pre-heat part 2” field entry less than 125?
	    		if(preHeat < 125) {
	    			//Do not allow signature and display error message.
	    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " with material HY-100 pre heat field entry cannot be less than 125";
	    		}
    		}
    		else {
    			//Do not allow signature and display error message.
    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be HY-100";
    		}
    	}//Is “Thickest dim mem (part 1)” or “Thickest mem dim (part 2)” field entry greater than “1.125” and up to and including “2.750"?
    	else if(thickestDim > 1.125 && thickestDim <=2.750) {
    		//Is “JI material type 1” or “JI material type 2” field equal to “HY-100”?
    		if(jiMaterial.equalsIgnoreCase("HY-100")) {
    			//Is “Pre-heat part 1" or “Pre-heat part 2” field entry less than 150?
	    		if(preHeat < 150) {
	    			//Do not allow signature and display error message.
	    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " with material HY-100 pre heat field entry cannot be less than 150";
	    		}
    		}
    		else {
    			//Do not allow signature and display error message.
    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be HY-100";
    		}
    	}
		else {
			//Do not allow signature and display error message.
			responseString = "Validation Failed - for the technique sheet provided, the thickest dim mem value of " + thickestDim.toString() + " exceeds the maximum allowed of 2.750";
		}

    	
    	return responseString;
    }
    
    //The third page scenario for YD6E01,YD6E02,YD6H05
    private String validatePreHeatScenario3(String techSheet, Double thickestDim, Double preHeat, String jiMaterial) {
    	String responseString = "Validation Passed";
    	
    	//Is “Pre-heat part 1” or “Pre-heat part 2” field entry less than “125”?
		if(preHeat < 125) {
			//Is “Pre-heat part 1” or “Pre-heat part 2” field entry less than 60?
			if(preHeat < 60) {
				//Do not allow signature and display error message.
    			responseString = "Validation Failed - for technique sheet provided, pre heat field entry cannot be less than 60";
			}
			else {
				//Is “Thickest dim mem (part 1)” or “Thickest dim mem (part 2)” field entry equal to or less than “0.500”?
				if(thickestDim<=.500){
					//Is “JI material type 1” or “JI material type 2” field equal to “HY-80” or “HY-100”? If not then check for NiCu
					if(!jiMaterial.equalsIgnoreCase("HY-80") && !jiMaterial.equalsIgnoreCase("HY-100")) {
						//Is “JI material type 1” or “JI material type 2” field equal to “NiCu”? If not then error and cannot sign
						if(!jiMaterial.equalsIgnoreCase("NiCu")) {
							//Do not allow signature and display error message.
			    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be HY-80, HY-100, or NiCu";
						}
					}
				}
				else {
					//Is “JI material type 1” or “JI material type 2” field equal to “NiCu”? If not then error and cannot sign
					if(!jiMaterial.equalsIgnoreCase("NiCu")) {
						//Do not allow signature and display error message.
		    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be NiCu";
					}
				}
			}
		}
		
		return responseString;
    }
    
    //The fourth page scenario for YE0E02,YE0H03,YE0H04
    private String validatePreHeatScenario4(String techSheet, Double thickestDim, Double preHeat, String jiMaterial) {
    	String responseString = "Validation Passed";
    	
    	//Is “Pre-heat part 1” or “Pre-heat part 2” field entry less than “125”?
		if(preHeat < 125) {
			//Is “Pre-heat part 1” or “Pre-heat part 2” field entry less than 60?
			if(preHeat < 60) {
				//Do not allow signature and display error message.
    			responseString = "Validation Failed - for technique sheet provided, pre heat field entry cannot be less than 60";
			}
			else {
				//Is “Thickest dim mem (part 1)” or “Thickest dim mem (part 2)” field entry equal to or less than “0.500”?
				if(thickestDim<=.500){
					//Is “JI material type 1” or “JI material type 2” field equal to “HY-80” or “HY-100”? If not then check for CuNi
					if(!jiMaterial.equalsIgnoreCase("HY-80") && !jiMaterial.equalsIgnoreCase("HY-100")) {
						//Is “JI material type 1” or “JI material type 2” field equal to “CuNi”? If not then error and cannot sign
						if(!jiMaterial.equalsIgnoreCase("CuNi")) {
							//Do not allow signature and display error message.
			    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be HY-80, HY-100, or CuNi";
						}
					}
				}
				else {
					//Is “JI material type 1” or “JI material type 2” field equal to “CuNi”? If not then error and cannot sign
					if(!jiMaterial.equalsIgnoreCase("CuNi")) {
						//Do not allow signature and display error message.
		    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be CuNi";
					}
				}
			}
		}
		
		return responseString;
    }
    
    //The fifth page scenario for YE6E02,YE6H04,YE6H05,YE6H06
    private String validatePreHeatScenario5(String techSheet, Double thickestDim, Double preHeat, String jiMaterial) {
    	String responseString = "Validation Passed";
    	
    	//Is “Pre-heat part 1” or “Pre-heat part 2” field entry less than “125”?
		if(preHeat < 125) {
			//Is “Pre-heat part 1” or “Pre-heat part 2” field entry less than 60?
			if(preHeat < 60) {
				//Do not allow signature and display error message.
    			responseString = "Validation Failed - for technique sheet provided, pre heat field entry cannot be less than 60";
			}
			else {
				//Is “Thickest dim mem (part 1)” or “Thickest dim mem (part 2)” field entry equal to or less than “0.500”?
				if(thickestDim<=.500){
					//Is “JI material type 1” or “JI material type 2” field equal to “HY-80” or “HY-100”? If not then for CRES
					if(!jiMaterial.equalsIgnoreCase("HY-80") && !jiMaterial.equalsIgnoreCase("HY-100")) {
						//Is “JI material type 1” or “JI material type 2” field equal to “CRES302”, “CRES304”, “CRES304L”, “CRES316”, “CRES316L”, “CRES347”, “CRES410”, “CRESCF3M”, or “CRESCF8M”?
						if(!jiMaterial.equalsIgnoreCase("CRES302") && !jiMaterial.equalsIgnoreCase("CRES304") && !jiMaterial.equalsIgnoreCase("CRES304L") && !jiMaterial.equalsIgnoreCase("CRES316") && !jiMaterial.equalsIgnoreCase("CRES316L")
								&& !jiMaterial.equalsIgnoreCase("CRES347") && !jiMaterial.equalsIgnoreCase("CRES410") && !jiMaterial.equalsIgnoreCase("CRESCF3M") && !jiMaterial.equalsIgnoreCase("CRESCF8M") ) {
							//Do not allow signature and display error message.
			    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be HY-80, HY-100, CRES302, CRES304, CRES304L, CRES316, CRES316L, CRES347, CRES410, CRESCF3M, or CRESCF8M";
						}
					}
				}
				else {
					//Is “JI material type 1” or “JI material type 2” field equal to “CRES302”, “CRES304”, “CRES304L”, “CRES316”, “CRES316L”, “CRES347”, “CRES410”, “CRESCF3M”, or “CRESCF8M”?
					if(!jiMaterial.equalsIgnoreCase("CRES302") && !jiMaterial.equalsIgnoreCase("CRES304") && !jiMaterial.equalsIgnoreCase("CRES304L") && !jiMaterial.equalsIgnoreCase("CRES316") && !jiMaterial.equalsIgnoreCase("CRES316L")
							&& !jiMaterial.equalsIgnoreCase("CRES347") && !jiMaterial.equalsIgnoreCase("CRES410") && !jiMaterial.equalsIgnoreCase("CRESCF3M") && !jiMaterial.equalsIgnoreCase("CRESCF8M") ) {
						//Do not allow signature and display error message.
						responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be CRES302, CRES304, CRES304L, CRES316, CRES316L, CRES347, CRES410, CRESCF3M, or CRESCF8M";
					}
				}
			}
		}
		
		return responseString;
    }
    
    //The sixth page scenario for YE7E01,YE7E02,YE7E03,YE7H01,YE7H02,YE7H03,YE7H05,YE7H06
    private String validatePreHeatScenario6(String techSheet, Double thickestDim, Double preHeat, String jiMaterial) {
    	String responseString = "Validation Passed";
    	
    	//Is “Pre-heat part 1” or “Pre-heat part 2” field entry less than “125”?
		if(preHeat < 125) {
			//Is “Pre-heat part 1” or “Pre-heat part 2” field entry less than 60?
			if(preHeat < 60) {
				//Do not allow signature and display error message.
    			responseString = "Validation Failed - for technique sheet provided, pre heat field entry cannot be less than 60";
			}
			else {
				//Is “Thickest dim mem (part 1)” or “Thickest dim mem (part 2)” field entry equal to or less than “0.500”?
				if(thickestDim<=.500){
					//Is “JI material type 1” or “JI material type 2” field equal to “HY-80” or “HY-100”? If not then check for IN600 or IN625
					if(!jiMaterial.equalsIgnoreCase("HY-80") && !jiMaterial.equalsIgnoreCase("HY-100")) {
						//Is “JI material type 1” or “JI material type 2” field equal to “CuNi”? If not then error and cannot sign
						if(!jiMaterial.equalsIgnoreCase("IN600") && !jiMaterial.equalsIgnoreCase("IN625")) {
							//Do not allow signature and display error message.
			    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be HY-80, HY-100, IN600 or IN625";
						}
					}
				}
				else {
					//Is “JI material type 1” or “JI material type 2” field equal to “CuNi”? If not then error and cannot sign
					if(!jiMaterial.equalsIgnoreCase("IN600") && !jiMaterial.equalsIgnoreCase("IN625")) {
						//Do not allow signature and display error message.
		    			responseString = "Validation Failed - for thickest dim mem value of " + thickestDim.toString() + " material type must be IN600 or IN625";
					}
				}
			}
		}
		
		return responseString;
    }
    
    private SimpleResponse createResponse(String results) {
        return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
    }

    private void setOutput(SimpleResponse response) {
        output = Chason.toString(response.generateJson());
    }

    @Override
    public String getOutput() {
        return output;
    }


}
