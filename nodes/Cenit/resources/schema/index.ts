import type { INodeProperties } from 'n8n-workflow';

export const schemaDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Schema"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Schema",
					"value": "GET Setup Schema",
					"action": "Returns a list of schemas",
					"description": "Returns a list of schemas you've previously created. The schemas are returned in sorted order, with the most recent schema appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/schema/"
						}
					}
				},
				{
					"name": "POST Setup Schema",
					"value": "POST Setup Schema",
					"action": "Create or update an schema",
					"description": "Creates or updates the specified schema. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/schema/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/schema/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Schema"
					],
					"operation": [
						"GET Setup Schema"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/schema/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Schema"
					],
					"operation": [
						"POST Setup Schema"
					]
				}
			}
		},
];
