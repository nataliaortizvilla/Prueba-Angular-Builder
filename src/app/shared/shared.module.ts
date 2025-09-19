import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HttpClientModule, HttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
export function createTranslateLoader(http: HttpClient): TranslateHttpLoader {
    return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

import { TaskDirective } from './directive/task.directive';

// Primeng
import { RippleModule } from 'primeng/ripple';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import { DialogModule } from 'primeng/dialog';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ChipsModule } from 'primeng/chips';
import { PanelModule } from 'primeng/panel';

import { InputTextareaModule } from 'primeng/inputtextarea';
import { CardModule } from 'primeng/card';
import { TabViewModule } from 'primeng/tabview';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { CalendarModule } from 'primeng/calendar';
import { TableModule } from 'primeng/table';
import { StepsModule } from 'primeng/steps';
import { InputMaskModule } from 'primeng/inputmask';

import { MessagesModule } from 'primeng/messages';
import { MessageModule } from 'primeng/message';

// Pipe
import { CheckEmptyPipe } from './pipes/check-empty.pipe';
import { SafePipe } from './pipes/safe.pipe';


@NgModule({
    declarations: [
        TaskDirective,
        CheckEmptyPipe,
        SafePipe
    ],
    imports: [
        CommonModule,
        HttpClientModule,
        ReactiveFormsModule,


        TranslateModule.forChild({
            loader: {
                provide: TranslateLoader,
                useFactory: (createTranslateLoader),
                deps: [HttpClient]
            }
        }),

        RippleModule,
        ButtonModule,
        CheckboxModule,
        InputSwitchModule,
        InputNumberModule,
        MultiSelectModule,
        InputTextareaModule,
        InputTextModule,
        DropdownModule,
        DialogModule,
        ConfirmDialogModule,
        ScrollPanelModule,
        PanelModule,
        ToastModule,
        ProgressSpinnerModule,
        CardModule,
        TabViewModule,
        AutoCompleteModule,
        CalendarModule,
        TableModule,
        ChipsModule,
        StepsModule,
        InputMaskModule,
        MessageModule,
        MessagesModule,
    ],
    exports: [
        // Commons Modules
        HttpClientModule,
        ReactiveFormsModule,
        TranslateModule,

        TaskDirective,

        // Primeng Modules
        RippleModule,
        ButtonModule,
        CheckboxModule,
        InputSwitchModule,
        InputNumberModule,
        MultiSelectModule,
        ScrollPanelModule,
        PanelModule,
        ConfirmDialogModule,
        ProgressSpinnerModule,
        ToastModule,
        DialogModule,
        DynamicDialogModule,
        DropdownModule,
        InputTextModule,
        InputTextareaModule,
        TabViewModule,
        ChipsModule,
        StepsModule,
        CardModule,
        InputMaskModule,
        MessageModule,
        MessagesModule,

        // Pipe
        CheckEmptyPipe
    ]
})
export class SharedModule { }
