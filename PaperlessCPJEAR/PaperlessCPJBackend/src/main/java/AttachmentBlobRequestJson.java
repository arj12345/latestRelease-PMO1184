import java.util.List;

public class AttachmentBlobRequestJson {

	String xref;
	List<Integer> attachmentIds;
	
	AttachmentBlobRequestJson(String xref, List<Integer> attachmentIds){
		this.xref = xref;
		this.attachmentIds = attachmentIds;
	}
	
	AttachmentBlobRequestJson(){

	}

	public String getXref() {
		return xref;
	}

	public void setXref(String xref) {
		this.xref = xref;
	}

	public List<Integer> getAttachmentIds() {
		return attachmentIds;
	}

	public void setAttachmentIds(List<Integer> attachmentIds) {
		this.attachmentIds = attachmentIds;
	}
	
	
}
