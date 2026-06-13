import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { connectionDescription } from './resources/connection';
import { connectionRoleDescription } from './resources/connection-role';
import { dataEventDescription } from './resources/data-event';
import { schedulerDescription } from './resources/scheduler';
import { webhookDescription } from './resources/webhook';
import { translatorDescription } from './resources/translator';
import { flowDescription } from './resources/flow';
import { dataTypeDescription } from './resources/data-type';
import { namespaceDescription } from './resources/namespace';
import { schemaDescription } from './resources/schema';

export class Cenit implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Cenit',
                name: 'N8nDevCenit',
                icon: { light: 'file:./cenit.png', dark: 'file:./cenit.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Cenit IO: Open iPaaS for data and business integration.',
                defaults: { name: 'Cenit' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevCenitApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Connection",
					"value": "Connection",
					"description": "Connection are the representation of endpoint. \n"
				},
				{
					"name": "Connection Role",
					"value": "Connection Role",
					"description": "Define a group of webhooks that can apply to several connections.       \n"
				},
				{
					"name": "Data Event",
					"value": "Data Event",
					"description": "Allow that objects flow through the hub. The creation of new objects \nand/or changes in existing objects will result in events. These events \nultimately result in calls being made to various Flows in your endpoints.\n"
				},
				{
					"name": "Scheduler",
					"value": "Scheduler",
					"description": "Schedulers are events triggered on a certain moment and can be optionally recurrent.\n"
				},
				{
					"name": "Webhook",
					"value": "Webhook",
					"description": "Define an HTTP Method and params.\n"
				},
				{
					"name": "Translator",
					"value": "Translator",
					"description": "A translator defines a logic for data manipulation. Data manipulation can occurs in the following scenarios:\n  - Importing outside data into Cenit\n  - Updating data already stored in Cenit\n  - Converting data already stored in Cenit\n  - Exporting data outside Cenit\n"
				},
				{
					"name": "Flow",
					"value": "Flow",
					"description": "A flow defines how data is processed by the execution of one or more actions, if \nthe data is coming in to Cenit or going out of Cenit. Data processing involve:\n\n  ₋ An execution trigger to start the data processing\n  \n  ₋ Data types\n  \n  ₋ Translators\n  \n  ₋ Connections & Webhooks\n"
				},
				{
					"name": "Data Type",
					"value": "Data Type",
					"description": "Define a data type is as simple as a JSON Schema http://json-schema.org\n"
				},
				{
					"name": "Namespace",
					"value": "Namespace",
					"description": "Define space of names to use across all the tenants    \n \n"
				},
				{
					"name": "Schema",
					"value": "Schema",
					"description": ""
				}
			],
			"default": ""
		},
		...connectionDescription,
		...connectionRoleDescription,
		...dataEventDescription,
		...schedulerDescription,
		...webhookDescription,
		...translatorDescription,
		...flowDescription,
		...dataTypeDescription,
		...namespaceDescription,
		...schemaDescription
                ],
        };
}
