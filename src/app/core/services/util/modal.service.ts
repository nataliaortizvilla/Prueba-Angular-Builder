import { Injectable, Type } from '@angular/core';
import { FilterGridModel } from '@core/utils/filter-grid.model';
import { TreeNode } from 'primeng/api';
import { DialogService, DynamicDialogConfig } from 'primeng/dynamicdialog';
import { takeUntil } from 'rxjs/operators';
import { AlertService } from './alert.service';

@Injectable({
    providedIn: 'root'
})
export class ModalService extends FilterGridModel {

    selectedNode: TreeNode;
    serviceData: any;
    functionServiceData: any;
    estaConfirmado = false;

    constructor(public dialogService: DialogService, private alertService: AlertService) {
        super();
    }

    /**
     *
     * @param number page
     */
    filter(page: number): void {
        this.serviceData[this.functionServiceData]({ ...this.formFilter.value }, page).subscribe((obsTable) => {
            this.obsTable$ = obsTable;
        }, (error) => {
            this.alertService.exception(error);
        });
    }

    /**
     *
     * @param DynamicDialogConfig jdconfig
     * @param Type<any> modalComponent
     * @param * unsubscribe$
     * @param * formatItem
     */
    createModalAnOpen(jdconfig: DynamicDialogConfig, modalComponent?: Type<any>, unsubscribe$?, formatItem = null): void {
        const ref = this.dialogService.open(modalComponent, { ...jdconfig });
        ref.onClose.pipe(takeUntil(unsubscribe$)).subscribe((el: any) => {
            if (el && this.selectedNode.children && formatItem !== null) {
                this.selectedNode.children =
                    [...this.selectedNode.children, formatItem(el)];
            } else if (el) {
                this.estaConfirmado = el;
                this.filter(this.actPage);
            }
            ref.destroy();
        });
    }

    /**
     *
     * @param DynamicDialogConfig jdconfig
     * @param Type<any> modalComponent
     * @param * unsubscribe$
     * @param * formatItem
     */
    construirYAbrirModal(jdconfig: DynamicDialogConfig, modalComponent?: Type<any>, unsubscribe$?): any {
        const ref = this.dialogService.open(modalComponent, { ...jdconfig });
        return ref.onClose.pipe(takeUntil(unsubscribe$));
    }
}
