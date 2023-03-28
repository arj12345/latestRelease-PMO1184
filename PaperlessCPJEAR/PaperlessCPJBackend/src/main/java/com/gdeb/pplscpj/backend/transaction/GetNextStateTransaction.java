package com.gdeb.pplscpj.backend.transaction;

import java.util.ArrayList;
import java.util.List;

import javax.ejb.SessionContext;
import javax.persistence.EntityManager;
import javax.persistence.Query;
import javax.ws.rs.BadRequestException;

import com.gdeb.chason.Chason;
import com.gdeb.pplscpj.backend.json.RoutingTypeOqeJson;
import com.gdeb.pplscpj.backend.json.SimpleResponse;
import com.gdeb.pplscpj.db.model.RoutingTypeOqe;

	public class GetNextStateTransaction extends Transaction{
		private String output;
		private String processType;
		private String routingType;
		private String action;
		private String condition;

		public GetNextStateTransaction(EntityManager em, SessionContext sc, String processType, String routingType, String action, String condition) {
			super(em, sc);
			this.processType = processType;
			this.routingType = routingType;
			this.action = action;
			this.condition = condition;
		}

		@Override
		public void execute() {

			Query query = em.createQuery("select a.id.nextRoutingType from StateTransition a where a.id.currentRoutingType = :arg1 and a.id.processType = :arg2"
					+ " and a.id.action = :arg3 and a.id.condition = :arg4");

			query.setParameter("arg1", routingType);
			query.setParameter("arg2", processType);
			query.setParameter("arg3", action);
			query.setParameter("arg4", condition);
			

			// Need to get a "List" when you get the query results, however this should always just be one record.
			List<String> nextRoutingList = query.getResultList();
			
			String nextRouting= "";
			
			if(nextRoutingList!=null) {
				nextRouting = nextRoutingList.get(0);
			}
			else {
				throw new BadRequestException("Unable to find next routing/state in the state transition table"); 
			}
			
			SimpleResponse response = createResponse(nextRouting);
			
			setOutput(response);
		}

		@Override
		public String getOutput() {
			return output;
		}
		
		private SimpleResponse createResponse(String results) {
			return new SimpleResponse(true, GENERIC_SUCCESS, Chason.convert(results));
		}
		
		private void setOutput(SimpleResponse response){
			output = Chason.toString(response.generateJson());
		}
	}

