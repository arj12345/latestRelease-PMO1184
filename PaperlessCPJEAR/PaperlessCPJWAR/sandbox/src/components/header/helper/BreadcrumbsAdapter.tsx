import {useLocation, useParams} from "react-router-dom";
import {Crumb, NestedCrumb} from "@d604/origin-ui";
import {MapRoutes, ROUTES} from "../../../constants/Urls";

export function BreadcrumbsAdapter(): Array<Crumb | NestedCrumb> {

    const loc = useLocation()
    const {xref = ""} = useParams()

    const path = loc.pathname

    let breadcrumbs: Array<Crumb | NestedCrumb> = []

    const homeCrumb = {
        title: "Home",
        path: ROUTES.HOME
    }

    const xrefCrumb = ((isDisabled: boolean) => ({
        title: xref,
        path: MapRoutes.VIEW_ERS_RECORD(xref),
        isDisabled
    }))
console.log(xref, path)

    if(xref) {
        switch (path) {
            case MapRoutes.VIEW_ERS_RECORD(xref):
                breadcrumbs.push(...[homeCrumb, xrefCrumb(true)]);
                break;
            case MapRoutes.MANAGE_OVERRIDES(xref):
                breadcrumbs.push(...[homeCrumb, xrefCrumb(false), {
                    title: 'Manage Overrides',
                    isDisabled: true
                }]);
                break;
            default: breadcrumbs.push(homeCrumb);
        }
    } else {
        switch (path) {
            case ROUTES.SEARCH_RESULTS:
                breadcrumbs.push(...[homeCrumb, {
                    title: 'Search Results',
                    isDisabled: true
                }]);
                break;
            case ROUTES.MY_RECORDS:
                breadcrumbs.push(...[homeCrumb, {
                    title: 'My Records',
                    isDisabled: true
                }]);
                break;
            default: breadcrumbs.push(homeCrumb);
        }
    }



    return breadcrumbs
}