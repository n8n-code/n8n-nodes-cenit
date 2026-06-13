import type { INodeProperties } from 'n8n-workflow';

export const schedulerDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Scheduler"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Scheduler",
					"value": "GET Setup Scheduler",
					"action": "Returns a list of schedulers",
					"description": "Returns a list of schedulers you've previously created. The schedulers are returned in sorted order, with the most recent scheduler appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/scheduler/"
						}
					}
				},
				{
					"name": "POST Setup Scheduler",
					"value": "POST Setup Scheduler",
					"action": "Create or update an scheduler",
					"description": "Creates or updates the specified scheduler. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/scheduler/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/scheduler/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scheduler"
					],
					"operation": [
						"GET Setup Scheduler"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/scheduler/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Scheduler"
					],
					"operation": [
						"POST Setup Scheduler"
					]
				}
			}
		},
];
