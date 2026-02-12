import { ReduxCache } from "../../redux/common";

// "id": {
//     "badge": "107885",
//     "courseCode": "A000359",
//     "certificationId": "06095735-0025-4984-9A3A-2A9427570FDA",
//     "_persistence_fetchGroup": null
//   },
//   "title": "Grade A Cleanliness T-CONTRA - Groton",
//   "certificationFamily": "Machinist",
//   "sectionTitle": "Certification",
//   "completionDate": null,
//   "expiryDate": "2022-06-30T00:00:00Z",
//   "scheduledCompletionDate": null,
//   "enrolled": null,
//   "status": "Incomplete, Overdue",
//   "daysDue": -75

export interface ExpiredCornerStoneState extends Omit<ReduxCache, 'data'> {
  data: ExpiredCornerStone[] | null
}

export interface ExpiredCornerStone {
  id: {
    badge: string,
    courseCode: string,
    certificationId: string,
    _persistence_fetchGroup: null
  },
  course_title: string,
  certificationFamily: string,
  sectionTitle: string,
  completionDate: null,
  expiryDate: string,
  scheduledCompletionDate: null,
  enrolled: null,
  status: string,
  daysDue: number
}