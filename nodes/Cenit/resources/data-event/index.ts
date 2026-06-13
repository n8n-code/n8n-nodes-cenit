import type { INodeProperties } from 'n8n-workflow';

export const dataEventDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Data Event"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Observer",
					"value": "GET Setup Observer",
					"action": "Returns a list of events",
					"description": "Returns a list of events you've previously created. The events are returned in sorted order, with the most recent event appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/observer/"
						}
					}
				},
				{
					"name": "POST Setup Observer",
					"value": "POST Setup Observer",
					"action": "Create or update an event",
					"description": "Creates or updates the specified event observer. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/observer/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/observer/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Event"
					],
					"operation": [
						"GET Setup Observer"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/observer/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Event"
					],
					"operation": [
						"POST Setup Observer"
					]
				}
			}
		},
];
