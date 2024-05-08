package com.gdeb.pplscpj.backend.json;

import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.List;

import com.gdeb.pplscpj.db.model.SignatureOQES;
import com.gdeb.pplscpj.db.model.SignatureOQESPK;

public class PolySummaryThicknessDataJson {
	public List<Layer> layers = new ArrayList<>();
	
	public Totals overallTotal;
	public Totals HDPETotal;
	public Totals PPCTotal;
	public Totals beadsTotal;
	
	
	public PolySummaryThicknessDataJson(List<List<SignatureOQES>> allSignatureOqes) {
		// TODO Auto-generated constructor stub
		for(List<SignatureOQES> signatureOqes : allSignatureOqes) {
			Layer layer = new Layer(signatureOqes);
			layers.add(layer);
		}
		calculateTotals();
	}
	
	public void calculateTotals() {
		float overallT1 = 0;
		float overallT2 = 0;
		float overallT3 = 0;
		
		float HDPET1 = 0;
		float HDPET2 = 0;
		float HDPET3 = 0;
		
		float PPCT1 = 0;
		float PPCT2 = 0;
		float PPCT3 = 0;
		
		float beadT1 = 0;
		float beadT2 = 0;
		float beadT3 = 0;

		for(Layer layer: this.layers) {
			overallT1 += layer.T1Number;
			overallT2 += layer.T2Number;
			overallT3 += layer.T3Number;

			if(layer.kind != null && layer.kind.contentEquals("PPC")) {
				PPCT1 += layer.T1Number;
				PPCT2 += layer.T2Number;
				PPCT3 += layer.T3Number;
				
			}
			if(layer.type != null && layer.type.contentEquals("HDPE")) {
				HDPET1 += layer.T1Number;
				HDPET2 += layer.T2Number;
				HDPET3 += layer.T3Number;
			}
			else if(layer.type != null && layer.type.contentEquals("BEAD")) {
				beadT1 += layer.T1Number;
				beadT2 += layer.T2Number;
				beadT3 += layer.T3Number;
			}
		}
		
		this.overallTotal = new Totals(overallT1, overallT2, overallT3);
		this.HDPETotal = new Totals(HDPET1, HDPET2, HDPET3);
		this.PPCTotal = new Totals(PPCT1, PPCT2, PPCT3);
		this.beadsTotal = new Totals(beadT1, beadT2, beadT3);
	}
	
	
	public static class Layer{
		//public List<SignatureOqe> signatureOQEs;
		
		public String washer;
		public String T1;
		public float T1Number;
		public String T2;
		public float T2Number;
		public String T3;
		public float T3Number;
		public String kind;
		public String type;
		
		public Layer(List<SignatureOQES> signatureOqes) {
			//this.signatureOQEs = signatureOqes;
			for(SignatureOQES signatureOqe : signatureOqes) {
				SignatureOQESPK id = signatureOqe.getId();
				String name = signatureOqe.getName();
				switch(name) {
					case "LAYER_THICKNESS1" :
						if(signatureOqe.getValue().trim() != null && !signatureOqe.getValue().trim().isEmpty()) {
							this.T1 = signatureOqe.getValue().trim();
							this.T1Number = convertStringToNumber(this.T1);
							// new change to add padding to the number so that it looks consistent in the UI
							this.T1 = new DecimalFormat("0.00000").format(this.T1Number);
						}
						else {
							this.T1 = "0.00000";
							this.T1Number = Float.parseFloat(this.T1);
						}
						break;
					case "LAYER_THICKNESS2" :
						if(signatureOqe.getValue().trim() != null && !signatureOqe.getValue().trim().isEmpty()) {
							this.T2 = signatureOqe.getValue().trim();
							this.T2Number = convertStringToNumber(this.T2);
							// new change to add padding to the number so that it looks consistent in the UI
							this.T2 = new DecimalFormat("0.00000").format(this.T2Number);
						}
						else {
							this.T2 = "0.00000";
							this.T2Number = Float.parseFloat(this.T2);
						}
						break;
					case "LAYER_THICKNESS3" :
						if(signatureOqe.getValue().trim() != null && !signatureOqe.getValue().trim().isEmpty()) {
							this.T3 = signatureOqe.getValue().trim();
							this.T3Number = convertStringToNumber(this.T3);
							// new change to add padding to the number so that it looks consistent in the UI
							this.T3 = new DecimalFormat("0.00000").format(this.T3Number);
						}
						else {
							this.T3 = "0.00000";
							this.T3Number = Float.parseFloat(this.T3);
						}
						break;
					case "POLY_TYPE":
						this.type = signatureOqe.getValue().trim();
						break;
					case "WASHER_LAYER":
						this.washer = signatureOqe.getValue().trim();
						break;
					case "POLY_KIND":
						this.kind = signatureOqe.getValue().trim();
						break;
				}
			}
		}
		
		
		public float convertStringToNumber(String string) {
			float result = 0;
		
		        String trimedString = string.trim();
		        if (trimedString.contains("/")) {
		            int number = 0;
		            String[] fraction;
		            if (trimedString.contains(" ")) {
		                String[] splitString = trimedString.split(" ");
		                number = Integer.parseInt(splitString[0]);
		                fraction = splitString[1].split("/");
		            }
		            else if(trimedString.contains("-")) {
		            	String[] splitString = trimedString.split("-");
		                number = Integer.parseInt(splitString[0]);
		                fraction = splitString[1].split("/");
		            }
		            else {
		                fraction = trimedString.split("/");
		            }
		            int top = Integer.parseInt(fraction[0]);
		            int bottom = Integer.parseInt(fraction[1]);
		            	float fractionResult = ((float)top / (float)bottom);
		                result = (float)number + fractionResult;
		                return result;
		        }
		        else if(trimedString.contentEquals("")){
		        	return result;
		        }
		        else {
		            result = Float.parseFloat(trimedString);
		                return result; 
		        }
		}
	}
	
	class Totals{
		public String T1Display;
		public String T2Display;
		public String T3Display;
		
		public float T1Float;
		public float T2Float;
		public float T3Float;
		
		public Totals(float t1, float t2, float t3) {
			this.T1Display = new DecimalFormat("0.00000").format(t1);
			this.T1Float=t1;
			this.T2Display = new DecimalFormat("0.00000").format(t2);
			this.T2Float=t2;
			this.T3Display = new DecimalFormat("0.00000").format(t3);
			this.T3Float=t3;
		}
	}

}
